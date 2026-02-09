const { DataTypes} = require('sequelize');
const sequelize = require('./../../db');
const UserModel = require('./UserModel');

const PostModel = sequelize.define('Post', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: UserModel,
            key: 'id',
        },
        allowNull: false,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    // image: {
    //     type: DataTypes.STRING,
    //     allowNull: true,
    // },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    }
}, {
    tableName: 'posts',
});

// Встановлюємо зв'язок між користувачами та постами
UserModel.hasMany(PostModel, { foreignKey: 'userId' });
PostModel.belongsTo(UserModel, { foreignKey: 'userId' });

module.exports = PostModel;