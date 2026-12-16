const Product = require('../models/Product');

async function getAllProducts(req, res) {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            products: products
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve products'
        });
    }
}

async function getProductById(req, res) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product: product
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve product'
        });
    }
}

module.exports = {
    getAllProducts,
    getProductById
};