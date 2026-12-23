
const path = require('path');
const mongoose = require('mongoose');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const connectDB = require('./config/database');
const Product = require('./models/Product');
const products = require('./data/products.json');

async function seedProducts() {
    try {
        await connectDB();

        const operations = products.map(function (product) {
            const legacyId = Number(product.id);
            const productFields = { ...product };
            delete productFields.id;

            return {
                updateOne: {
                    filter: { legacyId: legacyId },
                    update: {
                        $set: {
                            ...productFields,
                            legacyId: legacyId
                        }
                    },
                    upsert: true
                }
            };
        });

        const result = await Product.bulkWrite(operations, { ordered: false });

        console.log('Products imported successfully!');
        console.log(`${result.upsertedCount} products added; ${result.modifiedCount} products updated`);

    } catch (error) {
        console.error('Import failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();
