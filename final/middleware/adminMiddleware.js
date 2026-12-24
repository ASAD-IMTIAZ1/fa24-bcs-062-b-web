function requireAdmin(req, res, next) {
    if (req.session.isAdmin !== true) {
        req.flash('error', 'Please log in first');
        return res.redirect('/admin/login');
    }

    return next();
}

module.exports = requireAdmin;
