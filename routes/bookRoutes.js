
const express = require("express");
const router = express.Router();

const {
  createBook,
  getAllBooks,
  searchBooks,
  getBookById,
  replaceBook,
  updateBook,
  deleteBook
} = require("../controllers/bookController");

// POST /api/books
router.post("/", createBook);

// GET /api/books
router.get("/", getAllBooks);

// GET /api/books/search?title=...
router.get("/search", searchBooks);

// GET /api/books/:id
router.get("/:id", getBookById);

// PUT /api/books/:id
router.put("/:id", replaceBook);

// PATCH /api/books/:id
router.patch("/:id", updateBook);

// DELETE /api/books/:id
router.delete("/:id", deleteBook);

module.exports = router;
