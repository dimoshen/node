const express = require('express');
const router = express.Router();
const path  = require('path');

const { uploadAvatar: avatarUpload, uploadPostImage: postImageUpload } = require('./../../config/multer');
const { getAllUsers, uploadAvatar  } = require('../controllers/userController');
const { getAllPosts, uploadPostImage } = require("../controllers/postController");
const { getAllProducts, createProduct  } = require('../controllers/productController');
const { register, login } = require("../controllers/authController");

// Додати нового користувача
router.post('/register', register);
// Додати новий продукт
router.post('/create-product', createProduct);

// Логін
router.post('/login', login);

// Отримати всіх користувачів
router.get('/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.status(200).json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).send({ error: 'Failed to fetch users' });
  }
});

// Отримати всі товари
router.get('/products', async (req, res) => {
  try {
    const products = await getAllProducts();
    res.status(200).json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).send({ error: 'Failed to fetch products' });
  }
});

// Отримати всі товари
router.get('/posts', async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.status(200).json(posts);
  } catch (err) {
    console.error('Error fetching posts:', err);
    res.status(500).send({ error: 'Failed to fetch posts' });
  }
});

router.get('/page', async (req, res) => {
  res.sendFile(path.resolve(__dirname, './../static', 'index.html'))
});

router.get('/download', async (req, res) => {
  res.download(path.resolve(__dirname, './../static', 'index.html'))
});

router.get('/features', async (req, res) => {
  res.sendFile(path.resolve(__dirname, './../static', 'features.html'))
});

router.post('/upload-avatar', avatarUpload.single('avatar'), uploadAvatar);
router.post('/upload-post-image', postImageUpload.single('image'), uploadPostImage);

module.exports = router;
