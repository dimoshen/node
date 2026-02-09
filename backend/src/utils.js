const bcrypt = require('bcrypt');

// Функція для хешування пароля
const saltRounds = 10; // Рівень складності хешування

const hashPassword = async (password) => {
    try {
        return await bcrypt.hash(password, saltRounds);
    } catch (error) {
        console.error('Error hashing password:', error);
        throw error;
    }
};

module.exports = {
    hashPassword
};
