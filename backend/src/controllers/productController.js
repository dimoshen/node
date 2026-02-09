const ProductService = require('../services/productService');

const createProduct = async (req, res) => {
  try {
    const newProduct = await ProductService.createProduct(req.body);
    res.status(201).send({
      message: `Product created successfully: name: ${newProduct.name}; price: ${newProduct.price}`,
    });
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).send({ error: 'Failed to create product' });
  }
};

const getAllProducts = async () => {
  try {
    return await ProductService.getAllProducts();
  } catch (err) {
    console.error('Error fetching products:', err);
    throw err;
  }
};

module.exports = {
  createProduct,
  getAllProducts,
};
