const Post = require("../models/PostModel");

const getAllPosts = async () => {
    return await Post.findAll();
};

const uploadPostImage = async (req, res) => {
    try {
        const filePath = `/uploads/posts/${req.file.filename}`;
        const postId = req.body.id;
        const post = await Post.findByPk(postId);

        if (!post) return res.status(404).send({ error: 'Post not found' });

        post.image = filePath;
        await post.save();

        res.status(200).send({ message: 'Post image uploaded successfully', imagePath: filePath });
    } catch (error) {
        console.error('Error uploading post image:', error);
        res.status(500).send({ error: 'Failed to upload post image' });
    }
};

module.exports = {
    getAllPosts,
    uploadPostImage
}