# MySQL Integration for TrendTrove - Complete Setup Guide

## Overview
This guide provides step-by-step instructions to connect MySQL to the signup and login database of the TrendTrove application and redirect to the home page after successful login.

## ✅ What's Been Implemented

### Backend Server (`server.js`)
- Node.js/Express server with RESTful API endpoints
- MySQL database connection with connection pooling
- User registration and authentication endpoints
- JWT token-based session management
- Password hashing with bcryptjs

### Database Setup
- MySQL database schema with `users` table
- Proper indexing and constraints
- Sample initialization script

### Frontend Integration
- Authentication JavaScript (`auth.js`) for API communication
- Form handling and validation
- Automatic redirect to home page after login

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
cd TrendTrove-Ecommerce
npm install
```

### 2. Configure MySQL
1. Install MySQL Server (if not already installed)
2. Create database:
```sql
CREATE DATABASE trendtrove;
```

3. Run the initialization script:
```bash
mysql -u root -p < database/init.sql
```

### 3. Update Environment Variables
Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=trendtrove
```

### 4. Start the Backend Server
```bash
npm start
# or
npm run dev
```

### 5. Test the Integration
- Server will run on: http://localhost:3000
- API endpoints:
  - POST `/api/signup` - User registration
  - POST `/api/login` - User authentication
  - GET `/api/check-auth` - Check login status

## 📋 API Endpoints

### Signup
```javascript
POST /api/signup
Body: { name, email, password }
Response: { message: "User created successfully" }
```

### Login
```javascript
POST /api/login
Body: { email, password }
Response: { message, token, user }
```

### Check Auth
```javascript
GET /api/check-auth
Headers: { Authorization: "Bearer <token>" }
Response: { user }
```

## 🔧 Frontend Usage

### Form Integration
The login and signup forms in `login-sginup.html` are now connected to the backend via `auth.js`. The forms will:
1. Validate input client-side
2. Send data to the backend API
3. Handle responses and errors
4. Redirect to home page after successful login

### Redirect After Login
After successful login, users are automatically redirected to `index.html` (home page).

## 📊 Database Schema

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🛠️ Troubleshooting

### Common Issues
1. **MySQL Connection Error**: Check credentials in `.env`
2. **Port Already in Use**: Change PORT in `.env`
3. **CORS Issues**: Ensure frontend and backend URLs match

### Testing
1. Start the server: `npm start`
2. Visit: http://localhost:3000
3. Test signup/login functionality

## 🎯 Features Implemented
- ✅ MySQL database connection
- ✅ User registration with email validation
- ✅ Secure password hashing
- ✅ JWT token authentication
- ✅ Login redirect to home page
- ✅ Form validation and error handling
- ✅ Session management
- ✅ Responsive design compatibility

## 📞 Support
For any issues with the MySQL integration, check:
1. MySQL server is running
2. Database credentials are correct
3. Server is running on port 3000
4. All dependencies are installed

## 🔄 Next Steps
1. Install dependencies: `npm install`
2. Configure MySQL
3. Start server: `npm start`
4. Test the integration
5. Deploy to production with proper environment variables
