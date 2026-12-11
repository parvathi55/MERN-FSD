
const User = require("../model/userSchema");

const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

  if (!regex.test(password || "")) {
    const error = new Error(
      "Password must contain at least 8 characters, uppercase, lowercase and special character"
    );
    error.name = "ValidationError";
    throw error;
  }
};

const createUser = async (data) => {
  validatePassword(data.password);

  const user = await User.create(data);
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

  if (data.password !== undefined) {
    validatePassword(data.password);
  }

  Object.assign(user, data);
  await user.save();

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


