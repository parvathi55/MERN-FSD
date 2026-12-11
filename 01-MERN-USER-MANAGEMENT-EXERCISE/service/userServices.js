
const User = require("../model/userSchema");

const createUser = async (data) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

  if (!passwordRegex.test(data.password || "")) {
    const error = new Error(
      "Password must contain at least 8 characters, uppercase, lowercase and special character"
    );
    error.name = "ValidationError";
    throw error;
  }

  const user = await User.create(data);
  user.password = undefined;
  return user;
};

const getAllUsers = async () => {
  return await User.find();
};

const getUserById = async (id) => {
  return await User.findById(id);
};

const updateUser = async (id, data) => {
  const user = await User.findById(id);
  if (!user) return null;

  Object.assign(user, data);
  await user.save();

  user.password = undefined;
  return user;
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};

