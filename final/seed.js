const mongoose = require('mongoose');

const connectDB = require('./config/database');
const Product = require('./models/Product');
const { P } = require('./config/examConstants');
const sourceProducts = require('./data/products.json');

const seedProducts = sourceProducts.slice(0, P).map(function (product) {
    const seedProduct = { ...product };
    seedProduct.legacyId = Number(seedProduct.id);
    delete seedProduct.id;
    return seedProduct;
});

async function validateSeedProducts() {
    if (seedProducts.length !== P) {
        throw new Error(`Seed data must contain exactly ${P} products`);
    }

    const names = seedProducts.map(function (product) {
        return product.name.trim().toLowerCase();
    });

    if (new Set(names).size !== seedProducts.length) {
        throw new Error('Seed data contains duplicate product names');
    }

    for (let index = 0; index < seedProducts.length; index += 1) {
        try {
            await new Product(seedProducts[index]).validate();
        } catch (error) {
            throw new Error(
                `Seed product ${index + 1} is invalid: ${error.message}`
            );
        }
    }
}

async function seedDatabase() {
    await connectDB();
    await validateSeedProducts();

    await Product.deleteMany({});
    await Product.insertMany(seedProducts);

    const count = await Product.countDocuments({});
    console.log(`Seeded ${count} products`);
}

async function runSeed() {
    try {
        await seedDatabase();
    } catch (error) {
        console.error('Seed failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

if (require.main === module) {
    runSeed();
}

module.exports = {
    seedProducts,
    validateSeedProducts,
    seedDatabase,
    runSeed
};
