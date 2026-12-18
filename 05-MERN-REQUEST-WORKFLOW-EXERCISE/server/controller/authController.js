
const {
  registerUser,
  loginUser
} = require("../service/authServices");

const generateToken = require("../utils/generateToken");

const sendTokenCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
  });
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password || age === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, password and age"
      });
    }

    if (!Number.isInteger(Number(age)) || Number(age) < 18 || Number(age) > 100) {
      return res.status(400).json({
        success: false,
        message: "Age must be a whole number between 18 and 100"
      });
    }

    const user = await registerUser(name, email, password, Number(age));
    const token = generateToken(user._id);

    sendTokenCookie(res, token);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password"
      });
    }

    const user = await loginUser(email, password);
    const token = generateToken(user._id);

    sendTokenCookie(res, token);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
  });

  res.status(200).json({
    success: true,
    message: "Logout successful"
  });
};

const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      age: req.user.age,
      role: req.user.role
    }
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe
};

