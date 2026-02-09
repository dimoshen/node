const PostService = require('../services/postService');

// const createProduct = async (req, res) => {
//     try {
//         const newProduct = await ProductService.createProduct(req.body);
//         res.status(201).send({
//             message: `Product created successfully: name: ${newProduct.name}; price: ${newProduct.price}`,
//         });
//     } catch (err) {
//         console.error('Error creating product:', err);
//         res.status(500).send({ error: 'Failed to create product' });
//     }
// };

const getAllPosts = async () => {
    try {
        return await PostService.getAllPosts();
    } catch (err) {
        console.error('Error fetching posts:', err);
        throw err;
    }
};


const uploadPostImage = async () => {
    try {
        return await PostService.uploadPostImage();
    } catch (err) {
        console.error('Error uploading post image:', err);
        throw err;
    }
};

module.exports = {
    getAllPosts,
    uploadPostImage
};
