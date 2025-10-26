const express = require('express');
const jwt = require('jsonwebtoken');
const regd_users = express.Router();
const { books, users } = require('./general'); // Import sample DB

// Secret key for JWT
const SECRET_KEY = "fingerprint_customer";

// Task 7: Login a registered user
regd_users.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password required" });
        }

        // Find the user
        const user = users.find(u => u.username === username && u.password === password);
        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Create JWT token
        const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });

        // Save user session
        req.session.user = { username };

        res.status(200).json({ message: "Login successful", token, user: { username } });
    } catch (err) {
        res.status(500).json({ message: "Login error", error: err.message });
    }
});

// Task 8: Add or modify a book review
regd_users.put('/auth/review/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const review = req.query.review;
        const username = req.session.user?.username;

        if (!username) {
            return res.status(401).json({ message: "Please login to add a review" });
        }

        if (!books[isbn]) {
            return res.status(404).json({ message: "Book not found" });
        }

        if (!review) {
            return res.status(400).json({ message: "Review text is required" });
        }

        // Add or update the review
        books[isbn].reviews[username] = review;

        res.status(200).json({
            message: "Review added/updated successfully",
            book: { isbn, reviews: books[isbn].reviews }
        });
    } catch (err) {
        res.status(500).json({ message: "Error adding review", error: err.message });
    }
});

// Task 9: Delete a book review
regd_users.delete('/auth/review/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const username = req.session.user?.username;

        if (!username) {
            return res.status(401).json({ message: "Please login to delete a review" });
        }

        if (!books[isbn] || !books[isbn].reviews[username]) {
            return res.status(404).json({ message: "Review not found for this user" });
        }

        // Delete the user's review
        delete books[isbn].reviews[username];

        res.status(200).json({
            message: "Review deleted successfully",
            book: { isbn, reviews: books[isbn].reviews }
        });
    } catch (err) {
        res.status(500).json({ message: "Error deleting review", error: err.message });
    }
});

module.exports.authenticated = regd_users;
