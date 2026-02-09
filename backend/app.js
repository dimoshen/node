const express = require("express");
const path = require('path');
const dotenv = require('dotenv');
const cors = require("cors"); // додано

const routes = require("./src/routes/routes");

const { requestTime, logger } = require('./src/middlewares/middlewares');

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestTime);
app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use('/', routes);

// Статичне обслуговування для директорій з аватарами та зображеннями постів
app.use('/uploads/avatars', express.static(path.join(__dirname, 'uploads', 'avatars')));
app.use('/uploads/posts', express.static(path.join(__dirname, 'uploads', 'posts')));


app.listen(PORT, () => console.log(`Server is running on port: ${PORT}...`));
