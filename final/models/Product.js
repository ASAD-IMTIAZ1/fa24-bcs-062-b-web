
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    legacyId: {
        type: Number,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true,
        enum: ['Shoes', 'Clothing', 'Accessories', 'Equipment']
    },
    categoryLabel: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    image: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        min: 0,
        default: 10
    },
    tag: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

// Return MongoDB's _id as a simple id field in API responses
productSchema.set('toJSON', {
    transform: function (document, returnedObject) {
        returnedObject.id = returnedObject._id.toString();
        delete returnedObject._id;
        delete returnedObject.__v;
        return returnedObject;
    }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
