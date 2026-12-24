const mongoose = require('mongoose');
const Product = require('../models/Product');

const CATEGORIES = ['Shoes', 'Clothing', 'Accessories', 'Equipment'];

function validationMessages(error) {
    if (!error || error.name !== 'ValidationError') {
        return [];
    }

    return Object.keys(error.errors).map(function (key) {
        return error.errors[key].message;
    });
}

function productValues(body) {
    return {
        name: String(body.name || ''),
        price: String(body.price || ''),
        category: String(body.category || ''),
        image: String(body.image || ''),
        description: String(body.description || ''),
        stock: String(body.stock || '')
    };
}

function productUpdate(values) {
    return {
        name: values.name,
        price: values.price,
        category: values.category,
        categoryLabel: values.category,
        image: values.image,
        description: values.description,
        stock: values.stock
    };
}

async function nextLegacyId() {
    const latestProduct = await Product.findOne({
        legacyId: { $exists: true }
    }).sort({ legacyId: -1 });

    return (latestProduct && latestProduct.legacyId || 0) + 1;
}

function renderNotFound(res) {
    return res.status(404).render('404', {
        message: 'Product not found'
    });
}

function renderLogin(req, res) {
    const errors = req.flash('error');

    res.render('admin/login', {
        error: errors[0] || null
    });
}

function login(req, res, next) {
    const password = String(req.body.password || '');
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
        const error = new Error('ADMIN_PASSWORD is not defined');
        return next(error);
    }

    if (password !== adminPassword) {
        return res.status(401).render('admin/login', {
            error: 'Invalid password'
        });
    }

    req.session.isAdmin = true;
    return req.session.save(function (error) {
        if (error) {
            return next(error);
        }

        return res.redirect('/admin/products');
    });
}

async function renderProducts(req, res, next) {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        const successMessages = req.flash('success');

        res.render('admin/products', {
            products,
            success: successMessages[0] || null
        });
    } catch (error) {
        next(error);
    }
}

function renderCreateForm(req, res) {
    res.status(200).render('admin/product-form', {
        isEditing: false,
        action: '/admin/products',
        submitLabel: 'Create product',
        values: productValues({}),
        errors: [],
        categories: CATEGORIES
    });
}

async function createProduct(req, res, next) {
    const values = productValues(req.body || {});

    try {
        const legacyId = await nextLegacyId();

        await Product.create({
            ...productUpdate(values),
            legacyId,
            gender: 'Unisex'
        });

        req.flash('success', 'Product created');
        return res.redirect('/admin/products');
    } catch (error) {
        const errors = validationMessages(error);

        if (errors.length > 0) {
            return res.status(422).render('admin/product-form', {
                isEditing: false,
                action: '/admin/products',
                submitLabel: 'Create product',
                values,
                errors,
                categories: CATEGORIES
            });
        }

        return next(error);
    }
}

async function renderEditForm(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return renderNotFound(res);
    }

    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return renderNotFound(res);
        }

        return res.render('admin/product-form', {
            isEditing: true,
            action: `/admin/products/${product._id}`,
            submitLabel: 'Update product',
            values: {
                name: product.name,
                price: product.price,
                category: product.category,
                image: product.image,
                description: product.description,
                stock: product.stock
            },
            errors: [],
            categories: CATEGORIES
        });
    } catch (error) {
        return next(error);
    }
}

async function updateProduct(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return renderNotFound(res);
    }

    const values = productValues(req.body || {});

    try {
        const existingProduct = await Product.findById(req.params.id);

        if (!existingProduct) {
            return renderNotFound(res);
        }

        const candidate = new Product({
            ...existingProduct.toObject(),
            ...productUpdate(values)
        });
        await candidate.validate();

        await Product.findByIdAndUpdate(
            req.params.id,
            productUpdate(values),
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        req.flash('success', 'Product updated');
        return res.redirect('/admin/products');
    } catch (error) {
        const errors = validationMessages(error);

        if (errors.length > 0) {
            return res.status(422).render('admin/product-form', {
                isEditing: true,
                action: `/admin/products/${req.params.id}`,
                submitLabel: 'Update product',
                values,
                errors,
                categories: CATEGORIES
            });
        }

        return next(error);
    }
}

async function deleteProduct(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return renderNotFound(res);
    }

    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return renderNotFound(res);
        }

        req.flash('success', 'Product deleted');
        return res.redirect('/admin/products');
    } catch (error) {
        return next(error);
    }
}

function logout(req, res, next) {
    req.session.destroy(function (error) {
        if (error) {
            return next(error);
        }

        res.clearCookie('connect.sid');
        return res.redirect('/admin/login');
    });
}

module.exports = {
    renderLogin,
    login,
    renderProducts,
    renderCreateForm,
    createProduct,
    renderEditForm,
    updateProduct,
    deleteProduct,
    logout
};
