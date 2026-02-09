const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const User = require('../models/UserModel');
const UserService = require('./../services/userService');
const {Op} = require("sequelize");

dotenv.config();

/// Логін користувача
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Пошук користувача за email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }

        // Порівняння паролів
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
            return res.status(401).send({ error: 'Invalid password' });
        }

        // Генерація токена
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // Повернення токена з інформацією про користувача (необов'язково)
        res.send({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Server error' });
    }
};


// Реєстрація користувача
const register = async (req, res) => {
    const { username, email } = req.body;

    try {
        // Перевірка, чи вже існує користувач з таким ім'ям користувача або електронною адресою
        const existingUser = await User.findOne({
            where: {
                [Op.or]: [
                    { username: username },
                    { email: email }
                ]
            }
        });

        if (existingUser) {
            return res.status(400).send({ error: 'User with this username or email already exists' });
        }

        const newUser = await UserService.createUser(req.body);
        res.status(201).send({
            message: `User created successfully: username: ${newUser.username}; email: ${newUser.email}`,
        });
    } catch (err) {
        console.error('Error creating user:', err);
        res.status(500).send({ error: 'Failed to create user' });
    }
};



// Вихід (лог-аут)
const logout = (req, res) => {
    // Реалізуйте логіку для виходу (можна просто видалити токен на клієнті)
};

module.exports = { login, register, logout };
