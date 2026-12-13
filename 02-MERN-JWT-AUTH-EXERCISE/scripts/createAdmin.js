
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword || !process.env.ADMIN_NAME) {
      throw new Error("ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
    }

    const existingAdmin = await User.findOne({ role: "ADMIN" });

    if (existingAdmin) {
      console.log("An admin account already exists.");
      return;
    }

    const existingUser = await User.findOne({ email: adminEmail });

    if (existingUser) {
      throw new Error("This email is already registered as a normal user.");
    }

    const admin = await User.create({
      name: process.env.ADMIN_NAME,
      email: adminEmail,
      password: adminPassword,
      age: Number(process.env.ADMIN_AGE) || 30,
      role: "ADMIN",
    });

    console.log("Admin account created successfully.");
    console.log("Admin email:", admin.email);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
