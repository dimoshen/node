const Product = require('../models/ProductModel');

const createProduct = async (productData) => {
    return await Product.create({
        ...productData,
        createdAt: new Date(),
        updatedAt: new Date()
    });
};

const getAllProducts = async () => {
    return await Product.findAll();
};

module.exports = {
    createProduct,
    getAllProducts,
};
