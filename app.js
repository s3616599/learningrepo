/**
* RMIT University Vietnam
* Course: COSC3060 Web Programming Studio
* Semester: 2025B
* Assessment: Fullstack in-class Lab Test
* Author: Peter John
* ID: v1234567
* Acknowledgement: Acknowledge the resources that you use here.
*/

// Declare packages used for this server file
const express = require('express');
const path = require('path');
require('dotenv').config();

// Import database connection (this also connects to MongoDB)
require('./db/mongoose');
const { Book, ReadingList } = require('./db/bookModel');

// Setup server
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files - configure public folder as static
app.use(express.static(path.join(__dirname, 'public')));

/** Routes */

// Homepage endpoint that when accessed will produce a random reading list for a week
app.get('/', async function (req, res) {
    try {
        // Get a random reading list with populated books
        const count = await ReadingList.countDocuments();
        const random = Math.floor(Math.random() * count);
        const readingList = await ReadingList.findOne().skip(random).populate('books');
        
        if (!readingList) {
            return res.render('list', { 
                readingList: null, 
                textbooks: [], 
                philosophy: [], 
                novels: [] 
            });
        }

        // Categorize books by type
        const textbooks = readingList.books.filter(book => book.category === 'TEXTBOOK');
        const philosophy = readingList.books.filter(book => book.category === 'PHILOSOPHY');
        const novels = readingList.books.filter(book => book.category === 'NOVEL');

        res.render('list', { 
            readingList, 
            textbooks, 
            philosophy, 
            novels 
        });
    } catch (error) {
        console.error('Error fetching reading list:', error);
        res.status(500).send('Server Error');
    }
});

// Refresh endpoint - POST to get a new random reading list
app.post('/', async function (req, res) {
    // Redirect to homepage which will load a new random reading list
    res.redirect('/');
});

// Book endpoint that when accessed will show detail information about a book and related books found in the database
app.get('/book/:title', async function (req, res) {
    try {
        const bookTitle = decodeURIComponent(req.params.title);
        const book = await Book.findOne({ title: bookTitle });
        
        if (!book) {
            return res.status(404).send('Book not found');
        }

        // Get related books (same category, excluding current book)
        const relatedBooks = await Book.find({ 
            category: book.category, 
            _id: { $ne: book._id } 
        }).limit(5);

        res.render('book', { book, relatedBooks });
    } catch (error) {
        console.error('Error fetching book:', error);
        res.status(500).send('Server Error');
    }
});

// Port number - use environment variable or default to 3000
const port = process.env.PORT || 3000;

// Start the server
app.listen(port, () => {
    console.log(`Server started on: http://localhost:${port}`);
});
