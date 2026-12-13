
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },

    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Book category is required"],
      trim: true,
    },

    publishedYear: {
      type: Number,
      required: [true, "Publication year is required"],
      min: [0, "Invalid publication year"],
      validate: {
        validator: Number.isInteger,
        message: "Publication year must be a whole number",
      },
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
