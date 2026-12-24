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

function renderProducts(req, res) {
    res.render('admin/products');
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
    logout
};
