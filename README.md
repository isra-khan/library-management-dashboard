# Library Management Dashboard

A full-stack library dashboard for managing books and user accounts. It uses an Express API, MongoDB/Mongoose, JWT authentication, and a browser-based dashboard.

## Features

- Signup and login with hashed passwords
- JWT-based authentication
- Create, view, replace, update, search, and delete books
- Search books by title or MongoDB ObjectId
- Filter books by Available or Issued status
- Database-driven dashboard statistics
- Responsive library dashboard interface

## Technologies

- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Tokens
- HTML, CSS, and JavaScript

## Requirements

- Node.js 18 or newer
- npm
- A MongoDB database

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/isra-khan/library-management-dashboard.git
   cd library-management-dashboard
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   MONGODB_URI=your-mongodb-connection-string
   JWT_SECRET=your-long-random-secret
   PORT=5001
   ```

   `PORT` is optional. The server defaults to port `5001`.

4. Start the server:

   ```bash
   node server.js
   ```

5. Open the application:

   ```text
   http://localhost:5001
   ```

## Authentication API

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create a user account |
| POST | `/api/auth/login` | Login and receive a JWT |

Example signup body:

```json
{
  "name": "Isra Khan",
  "email": "isra@example.com",
  "password": "password123"
}
```

Example login body:

```json
{
  "email": "isra@example.com",
  "password": "password123"
}
```

## Book API

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/books` | Create a book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/search?title=...` | Search by title |
| GET | `/api/books/:id` | Get a book by ObjectId |
| PUT | `/api/books/:id` | Replace all book fields |
| PATCH | `/api/books/:id` | Update selected fields |
| DELETE | `/api/books/:id` | Delete a book |

Example create-book body:

```json
{
  "title": "Peer-e-Kamil",
  "author": "Umera Ahmed",
  "category": "Fiction",
  "publishedYear": 2022,
  "available": true
}
```

## MongoDB Collections

MongoDB creates the required collections automatically when the first document is saved:

- `books` — created by the `Book` model
- `users` — created by the `User` model

Passwords are hashed before being stored. Plain-text passwords are never saved.

## Push to GitHub

Run these commands from the project directory:

```bash
echo "# library-management-dashboard" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/isra-khan/library-management-dashboard.git
git push -u origin main
```

If the repository already contains files, add and commit all project files instead:

```bash
git add .
git commit -m "first commit"
git push -u origin main
```

## Security

- Keep `.env` out of Git.
- Use a long, random `JWT_SECRET`.
- Do not expose MongoDB credentials or JWT secrets in frontend code.



https://github.com/user-attachments/assets/3f5129f2-7671-4573-8d4f-e6a1b6823e55


