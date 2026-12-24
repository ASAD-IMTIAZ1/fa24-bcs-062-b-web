
const path = require('path');
const mongoose = require('mongoose');

require('dotenv').config({
    path: path.join(__dirname, '..', '.env'),
    quiet: true
});

async function connectDB() {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error('MONGO_URI is not defined');
    }

    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');
}

module.exports = connectDB;
