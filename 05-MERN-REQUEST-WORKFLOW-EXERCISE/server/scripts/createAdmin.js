
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminExists = await User.findOne({
      email: "admin@loanworkflow.com"
    });

    if (adminExists) {
      console.log("Admin already exists");
      await mongoose.disconnect();
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@12345",
      10
    );

    await User.create({
      name: "Loan Admin",
      email: "admin@loanworkflow.com",
      password: hashedPassword,
      age: 30,
      role: "ADMIN"
    });

    console.log("Admin created successfully");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

createAdmin();

