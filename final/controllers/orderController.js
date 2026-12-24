const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');

function validateShippingInfo(shippingInfo) {
    if (!shippingInfo || typeof shippingInfo !== 'object') {
        return false;
    }

    const name = String(shippingInfo.name || '').trim();
    const email = String(shippingInfo.email || '').trim();
    const phone = String(shippingInfo.phone || '').trim();
    const address = String(shippingInfo.address || '').trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return Boolean(
        name &&
        emailPattern.test(email) &&
        phone &&
        address
    );
}

async function createOrder(req, res) {
    try {
        const body = req.body || {};
        const items = body.items;
        const shippingInfo = body.shippingInfo;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart must contain at least one item'
            });
        }

        if (!validateShippingInfo(shippingInfo)) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, phone and delivery address are required'
            });
        }

        const orderItems = [];
        let total = 0;

        for (const item of items) {
            const productId = String(item && item.productId || '');
            const quantity = Number(item && item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                return res.status(400).json({
                    success: false,
                    message: 'Quantity must be an integer between 1 and 99'
                });
            }

            if (!mongoose.isValidObjectId(productId)) {
                return res.status(400).json({
                    success: false,
                    message: 'A cart item contains an invalid product ID'
                });
            }

            const product = await Product.findById(productId);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'A product in the cart no longer exists'
                });
            }

            orderItems.push({
                product: product._id,
                quantity: quantity,
                price: product.price
            });
            total += product.price * quantity;
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            total: total,
            shippingInfo: {
                name: String(shippingInfo.name).trim(),
                email: String(shippingInfo.email).trim().toLowerCase(),
                phone: String(shippingInfo.phone).trim(),
                address: String(shippingInfo.address).trim()
            }
        });

        return res.status(201).json({
            success: true,
            order: order
        });
    } catch (error) {
        console.error('Order creation failed:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to create order'
        });
    }
}

module.exports = {
    createOrder
};
