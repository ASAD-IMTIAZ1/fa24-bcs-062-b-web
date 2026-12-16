
const express = require('express');

const router = express.Router();

const {
    getAllProducts,
    getProductById
} = require('../controllers/productController');

// Get all products
router.get('/', getAllProducts);

// Get one product
router.get('/:id', getProductById);

module.exports = router;
