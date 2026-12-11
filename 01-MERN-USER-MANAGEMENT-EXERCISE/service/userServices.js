
const User = require("../model/userSchema");

const createUser = async (data) => {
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
