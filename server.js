
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const authRoutes = require("./routes/authRoutes");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get("/styles.css", (req, res) => {
  res.sendFile(__dirname + "/styles.css");
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});
app.use("/api/books", bookRoutes);
app.use("/api/auth", authRoutes);
// Server port
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
