const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const MIN_PASSWORD_LENGTH = 8;

function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
}

function publicUser(user) {
    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    };
}

function getJwtSecret() {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined');
    }

    return process.env.JWT_SECRET;
}

async function register(req, res) {
    try {
        const body = req.body || {};
        const name = String(body.name || '').trim();
        const email = normalizeEmail(body.email);
        const password = String(body.password || '');

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required'
            });
        }

        if (password.length < MIN_PASSWORD_LENGTH) {
            return res.status(400).json({
                success: false,
                message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`
            });
        }

        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists'
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({
            name: name,
            email: email,
            password: passwordHash
        });

        return res.status(201).json({
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        if (error && error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists'
            });
        }

        console.error('Registration failed:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to register user'
        });
    }
}

async function login(req, res) {
    try {
        const body = req.body || {};
        const email = normalizeEmail(body.email);
        const password = String(body.password || '');

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({ email: email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            { user: { id: user._id.toString() } },
            getJwtSecret(),
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            success: true,
            token: token,
            user: publicUser(user)
        });
    } catch (error) {
        console.error('Login failed:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to log in'
        });
    }
}

async function getCurrentUser(req, res) {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        console.error('Failed to retrieve current user:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve current user'
        });
    }
}

module.exports = {
    register,
    login,
    getCurrentUser
};
