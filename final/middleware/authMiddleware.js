const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication token is required'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded.user || !decoded.user.id) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token'
            });
        }

        req.user = { id: decoded.user.id };
        return next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid authentication token'
        });
    }
}

module.exports = authMiddleware;
