const UserService = require('./../services/userService');

// Отримати всіх користувачів
const getAllUsers = async () => {
  try {
    return await UserService.getAllUsers();
  } catch (err) {
    console.error('Error fetching users:', err);
    throw err;
  }
}

const uploadAvatar = async () => {
  try {
    return await UserService.uploadAvatar()
  } catch (err) {
    console.error('Error uploading avatar:', err);
  }
}

module.exports = {
  getAllUsers,
  uploadAvatar
};
