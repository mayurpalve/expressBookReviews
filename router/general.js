const express = require('express');
const public_users = express.Router();

// Sample book database
let books = {
    123: { title: "The Alchemist", author: "Paulo Coelho", reviews: { user1: "Inspirational!", user2: "Loved it" } },
    456: { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", reviews: { user1: "Magical adventure" } },
    789: { title: "The Great Gatsby", author: "F. Scott Fitzgerald", reviews: {} }
};

// Sample user database
let users = [];

// ---------------- Tasks 1–6 -------------------

// Task 1: Get all books
public_users.get('/', async (req, res) => {
    try {
        res.status(200).json({ books: books });
    } catch (err) {
        res.status(500).json({ message: "Error fetching books", error: err.message });
    }
});

// Task 2: Get book details by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        if (books[isbn]) {
            res.status(200).json({ [isbn]: books[isbn] });
        } else {
            res.status(404).json({ message: "Book not found" });
        }
    } catch (err) {
        res.status(500).json({ message: "Error fetching book by ISBN", error: err.message });
    }
});

// Task 3: Get books by author
public_users.get('/author/:author', async (req, res) => {
    try {
        const author = req.params.author.toLowerCase();
        const result = {};
        Object.keys(books).forEach(isbn => {
            if (books[isbn].author.toLowerCase() === author) {
                result[isbn] = books[isbn];
            }
        });
        if (Object.keys(result).length > 0) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ message: "No books found by this author" });
        }
    } catch (err) {
        res.status(500).json({ message: "Error fetching books by author", error: err.message });
    }
});

// Task 4: Get books by title
public_users.get('/title/:title', async (req, res) => {
    try {
        const title = req.params.title.toLowerCase();
        const result = {};
        Object.keys(books).forEach(isbn => {
            if (books[isbn].title.toLowerCase() === title) {
                result[isbn] = books[isbn];
            }
        });
        if (Object.keys(result).length > 0) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ message: "No books found with this title" });
        }
    } catch (err) {
        res.status(500).json({ message: "Error fetching books by title", error: err.message });
    }
});

// Task 5: Get book reviews by ISBN
public_users.get('/review/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        if (books[isbn]) {
            res.status(200).json({ reviews: books[isbn].reviews });
        } else {
            res.status(404).json({ message: "Book not found" });
        }
    } catch (err) {
        res.status(500).json({ message: "Error fetching book reviews", error: err.message });
    }
});

// Task 6: Register new user
public_users.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        const existingUser = users.find(user => user.username === username);
        if (existingUser) {
            return res.status(409).json({ message: "Username already exists" });
        }

        users.push({ username, password });
        res.status(201).json({ message: "User registered successfully", user: { username } });
    } catch (err) {
        res.status(500).json({ message: "Error registering user", error: err.message });
    }
});

// ---------------- Tasks 10–13 (Async/Await with Promise simulation) -------------------

// Task 10: Get all books (async simulation)
public_users.get('/async/', async (req, res) => {
    try {
        const fetchBooks = () => new Promise(resolve => setTimeout(() => resolve(books), 500));
        const allBooks = await fetchBooks();
        res.status(200).json({ books: allBooks });
    } catch (err) {
        res.status(500).json({ message: "Error fetching books async", error: err.message });
    }
});

// Task 11: Get book details by ISBN (async)
public_users.get('/async/isbn/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const fetchBookByISBN = () => new Promise((resolve, reject) => {
            setTimeout(() => {
                if (books[isbn]) resolve(books[isbn]);
                else reject(new Error("Book not found"));
            }, 500);
        });

        const book = await fetchBookByISBN();
        res.status(200).json({ [isbn]: book });
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
});

// Task 12: Get books by author (async)
public_users.get('/async/author/:author', async (req, res) => {
    try {
        const author = req.params.author.toLowerCase();
        const fetchBooksByAuthor = () => new Promise((resolve, reject) => {
            const result = {};
            Object.keys(books).forEach(isbn => {
                if (books[isbn].author.toLowerCase() === author) result[isbn] = books[isbn];
            });
            setTimeout(() => Object.keys(result).length ? resolve(result) : reject(new Error("No books found by this author")), 500);
        });

        const authorBooks = await fetchBooksByAuthor();
        res.status(200).json(authorBooks);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
});

// Task 13: Get books by title (async)
public_users.get('/async/title/:title', async (req, res) => {
    try {
        const title = req.params.title.toLowerCase();
        const fetchBooksByTitle = () => new Promise((resolve, reject) => {
            const result = {};
            Object.keys(books).forEach(isbn => {
                if (books[isbn].title.toLowerCase() === title) result[isbn] = books[isbn];
            });
            setTimeout(() => Object.keys(result).length ? resolve(result) : reject(new Error("No books found with this title")), 500);
        });

        const titleBooks = await fetchBooksByTitle();
        res.status(200).json(titleBooks);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
});

module.exports.general = public_users;
