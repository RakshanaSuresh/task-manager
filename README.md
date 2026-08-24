Task Manager

A full-stack Task Manager application built with React, Node.js, Express, JWT authentication, and MySQL.

Features
User registration
User login
JWT authentication
Protected dashboard
Logout
Add tasks
Edit tasks
Delete tasks
Complete / Undo tasks
Search tasks
Filter tasks
Task statistics
User-specific tasks
MySQL database storage
Password hashing with bcrypt
Technologies
Frontend
React
Vite
React Router
Axios
CSS
Backend
Node.js
Express.js
JWT
bcryptjs
MySQL
dotenv
CORS
Project Structure
React/
│
├── task-manager/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── task-manager-server/
│   ├── db.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
Database

The application uses MySQL.

Main tables:

users
tasks

Users are connected to their tasks using:

users.id
     ↓
tasks.user_id

This allows each user to see only their own tasks.

Environment Variables

Create a .env file inside:

task-manager-server/

Example:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=task_manager
JWT_SECRET=your_secret_key

Do not upload .env to GitHub.

Make sure .gitignore contains:

node_modules/
.env
dist/
Backend Setup

Open a terminal:

cd task-manager-server

Install dependencies:

npm install

Start the backend:

node server.js

The API runs on:

http://localhost:5000
Frontend Setup

Open another terminal:

cd task-manager

Install dependencies:

npm install

Start the React application:

npm run dev

Vite will provide the local development URL.

Authentication Flow
React Login
     ↓
Axios
     ↓
POST /api/auth/login
     ↓
Express
     ↓
MySQL
     ↓
Password verification
     ↓
JWT generated
     ↓
JWT stored in localStorage
     ↓
Protected Dashboard

For protected requests:

React
  ↓
Axios Interceptor
  ↓
Authorization: Bearer <JWT>
  ↓
Express Authentication Middleware
  ↓
JWT verification
  ↓
MySQL
API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Tasks
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id

Task endpoints require JWT authentication.

Git Workflow

After making changes:

git status
git add .
git commit -m "Describe your changes"
git push
Author

Rakshana Suresh

License

This project is created for educational purposes.