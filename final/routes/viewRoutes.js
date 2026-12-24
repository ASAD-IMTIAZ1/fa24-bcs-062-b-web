const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();
const Product = require('../models/Product');

router.get('/', async function (req, res, next) {
    try {
        const products = await Product.find();
        res.render('index', { products: products });
    } catch (error) {
        next(error);
    }
});

router.get('/products/:id', async function (req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).render('404', {
            message: 'Product not found'
        });
    }

    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).render('404', {
                message: 'Product not found'
            });
        }

        return res.render('product', { product: product });
    } catch (error) {
        return next(error);
    }
});

module.exports = router;
