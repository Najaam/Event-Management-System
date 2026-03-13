const bcrypt = require("bcrypt");
const User = require("../models/Users");

const registerUser = async ({ fullName, email, password, role }) => {
  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    passwordHash,
    role: role || "User"
  });

  return user;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  return user;
};

const getProfile = async (userId) => {
  return await User.findById(userId).select("-passwordHash");
};

module.exports = {
  registerUser,
  loginUser,
  getProfile
};