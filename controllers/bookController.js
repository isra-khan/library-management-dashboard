
const Book = require("../models/bookModel");

const sendError = (res, error) => {
  const status = error.name === "ValidationError" ||
    error.name === "CastError"
    ? 400
    : 500;

  res.status(status).json({
    success: false,
    message: error.message
  });
};

// POST - Create a new book
const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      category,
      publishedYear,
      available
    } = req.body;

    // Create new book
    const newBook = new Book({
      title,
      author,
      category,
      publishedYear,
      available
    });

    // Save book in MongoDB
    const savedBook = await newBook.save();

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: savedBook
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET - Get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    sendError(res, error);
  }
};

// GET - Search books by title
const searchBooks = async (req, res) => {
  try {
    const title = typeof req.query.title === "string"
      ? req.query.title.trim()
      : "";

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "A title query is required"
      });
    }

    const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const books = await Book.find({
      title: { $regex: escapedTitle, $options: "i" }
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    sendError(res, error);
  }
};

// GET - Get a book by ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    sendError(res, error);
  }
};

// PUT - Replace a book
const replaceBook = async (req, res) => {
  try {
    const replacedBook = await Book.findOneAndReplace(
      { _id: req.params.id },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!replacedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book replaced successfully",
      data: replacedBook
    });
  } catch (error) {
    sendError(res, error);
  }
};

// PATCH - Update selected book fields
const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: updatedBook
    });
  } catch (error) {
    sendError(res, error);
  }
};

// DELETE - Delete a book
const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: deletedBook
    });
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  createBook,
  getAllBooks,
  searchBooks,
  getBookById,
  replaceBook,
  updateBook,
  deleteBook
};
