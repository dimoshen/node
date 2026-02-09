const User = require('../models/UserModel');
const { hashPassword } = require("../utils");

const createUser = async (userData) => {
    const passwordHash = await hashPassword(userData.password);

    return await User.create({
        ...userData,
        password_hash: passwordHash,
        createdAt: new Date(),
        updatedAt: new Date()
    });
};

const getAllUsers = async () => {
    return await User.findAll();
};


const uploadAvatar = async (req, res) => {
    try {
        const filePath = `/uploads/avatars/${req.file.filename}`;
        const userId = req.body.userId;
        const user = await User.findByPk(userId);

        if (!user) return res.status(404).send({ error: 'User not found' });

        user.avatar = filePath;
        await user.save();

        res.status(200).send({ message: 'Avatar uploaded successfully', avatarPath: filePath });
    } catch (error) {
        console.error('Error uploading avatar:', error);
        res.status(500).send({ error: 'Failed to upload avatar' });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    uploadAvatar
};