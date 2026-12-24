const express = require('express');

const router = express.Router();
const requireAdmin = require('../middleware/adminMiddleware');
const {
    renderLogin,
    login,
    renderProducts,
    renderCreateForm,
    createProduct,
    renderEditForm,
    updateProduct,
    deleteProduct,
    logout
} = require('../controllers/adminController');

router.get('/login', renderLogin);
router.post('/login', login);

router.use(requireAdmin);

router.get('/products', renderProducts);
router.get('/products/new', renderCreateForm);
router.post('/products', createProduct);
router.get('/products/:id/edit', renderEditForm);
router.post('/products/:id', updateProduct);
router.post('/products/:id/delete', deleteProduct);
router.post('/logout', logout);

module.exports = router;
