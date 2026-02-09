// const { Pool } = require("pg");

const dotenv = require('dotenv');
const { Sequelize } = require("sequelize");

dotenv.config();

const host = process.env.HOST;
const userName = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;
const database = process.env.DB_DATABASE;

const sequelize = new Sequelize(database, userName, password, {
  host: host,
  dialect: 'postgres',
});

sequelize.authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

// const pool = new Pool({
//   host: process.env.HOST,
//   port: process.env.DB_PORT,
//   user: process.env.DB_USERNAME,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_DATABASE
// });
//
// module.exports = pool;

module.exports = sequelize;