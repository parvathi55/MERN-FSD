
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../model/userSchema");

const resetPassword = async () => {
  try {
    await connectDB();

    const user = await User.findOne({
      email: "admin@example.com",
      role: "ADMIN",
    });

    if (!user) {
      throw new Error("Admin account not found");
    }

    user.password = process.env.ADMIN_PASSWORD;
    await user.save();

    console.log("Admin password reset successfully");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();
