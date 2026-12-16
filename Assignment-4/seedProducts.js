
require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');
const products = require('./data/products.json');

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Connected to MongoDB');

        // Remove existing products before importing
        await Product.deleteMany({});

        // Convert old numeric IDs into legacyId
        const productsToInsert = products.map(function (product) {
            return {
                ...product,
                legacyId: product.id
            };
        });

        // Insert products into MongoDB
        await Product.insertMany(productsToInsert);

        console.log('Products imported successfully!');
        console.log(`${productsToInsert.length} products added`);

    } catch (error) {
        console.error('Import failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();
