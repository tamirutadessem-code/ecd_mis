const express = require('express');
const childRoutes = require('./modules/child/child.routes'); // Import the routes

const app = express();

// Middleware to parse JSON
app.use(express.json());

// --- Routes ---
// Any request to /children will be handled by the child routes
app.use('/children', childRoutes); 

// A simple health check route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Child Service is healthy!' });
});

// 404 Handler
app.use((req, res, next) => {
    const error = new Error('Route Not Found');
    error.statusCode = 404;
    next(error);
});

// Global Error Handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
});

module.exports = app;