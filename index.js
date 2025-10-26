const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());

// Session setup for customer routes
app.use(
    '/customer',
    session({
        secret: 'fingerprint_customer',
        resave: true,
        saveUninitialized: true,
        cookie: { secure: false }, // Set true if using HTTPS
    })
);

// Authentication middleware for protected customer routes
app.use('/customer/auth/*', async (req, res, next) => {
    try {
        // Check session user
        if (!req.session.user) {
            return res.status(401).json({ message: 'Unauthorized: Please log in' });
        }

        // Check Authorization header
        const authHeader = req.headers['authorization'];
        if (!authHeader) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const token = authHeader.split(' ')[1]; // Bearer <token>
        if (!token) {
            return res.status(401).json({ message: 'Token missing in header' });
        }

        // Verify JWT
        const decoded = await jwt.verify(token, 'fingerprint_customer');
        req.user = decoded; // Attach decoded user info to request
        next(); // Proceed to route
    } catch (err) {
        return res.status(401).json({ message: 'Authentication failed', error: err.message });
    }
});

// Customer routes (authenticated)
app.use('/customer', customer_routes);

// General routes (public)
app.use('/', genl_routes);

// Start server
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
