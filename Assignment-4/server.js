
require('dotenv').config();

const express = require('express');
const path = require('path');

const connectDB = require('./config/database');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api/products', productRoutes);

// Serve frontend files
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// Start server after database connection
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
