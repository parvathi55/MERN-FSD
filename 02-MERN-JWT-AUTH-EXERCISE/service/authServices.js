
const User = require("../model/userSchema");

const registerUser = async (userData) => {
  const { name, email, password, age } = userData;

  if (!name || !email || !password || age === undefined) {
    const error = new Error("All fields are required");
    error.statusCode = 400;
    throw error;
  }

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    age,
    role: "USER",
  });

  return user;
};

const loginUser = async (email, password) => {
  if (!email || !password) {
    const error = new Error("Email and password are required");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({
    email: email.toLowerCase().trim(),
  }).select("+password");

  if (!user) {
    const error = new Error("User not found with this email");
    error.statusCode = 404;
    throw error;
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

const getLoggedInUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User no longer exists");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
  getLoggedInUser,
};

