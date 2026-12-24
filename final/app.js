const express = require('express');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');

const connectDB = require('./config/database');
const viewRoutes = require('./routes/viewRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is not defined');
}

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true
    }
}));
app.use(flash());

app.use(function (req, res, next) {
    res.locals.isAdmin = req.session.isAdmin === true;
    next();
});

app.use('/', viewRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/admin', adminRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.use(function (req, res) {
    res.status(404).render('404', {
        message: 'Page not found'
    });
});

app.use(function (error, req, res, next) {
    console.error('Unhandled application error:', error);
    res.status(500).render('500');
});

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = app;
module.exports.startServer = startServer;
