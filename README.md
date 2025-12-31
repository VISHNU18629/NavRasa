# NavRasa - E-commerce Backend API

A secure and scalable backend API for an e-commerce application built with Node.js, Express, and MongoDB. This API handles user authentication, profile management, and order processing.

## Features

- 🔐 JWT-based authentication
- 👤 User registration and login
- 🔄 Protected routes
- 🛒 Order management
- 🔒 Password hashing with bcrypt
- ⚡ Rate limiting and security middleware
- 🚀 RESTful API design

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB Atlas account or local MongoDB instance

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NavRasa/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the `backend` directory with the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=15m
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/register` - Register a new user
- `POST /api/login` - Login user and get JWT token

### User

- `GET /api/profile` - Get current user's profile (Protected)

### Orders

- `POST /api/order` - Create a new order (Protected)
- `GET /api/orders` - Get all orders for current user (Protected)

## Testing the API

### 1. Register a New User
```http
POST /api/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2. Login
```http
POST /api/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 3. Access Protected Routes
Add the JWT token to the Authorization header:
```
Authorization: Bearer your_jwt_token_here
```

## Project Structure

```
backend/
├── src/
│   ├
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Database models
│   ├── routes/         # Route definitions
│   └── server.js       # Main server file
├── .env                # Environment variables
└── package.json
```

## Security

- Password hashing with bcrypt
- JWT authentication
- Rate limiting
- Input validation
- Security headers with Helmet
- HTTP Parameter Pollution protection

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | - |
| JWT_SECRET | Secret for signing JWT tokens | - |
| JWT_EXPIRE | JWT expiration time | 15m |
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development |


## Acknowledgments

- Built with Node.js and Express
- MongoDB for database
- JWT for authentication
- Various npm packages for security and utilities
