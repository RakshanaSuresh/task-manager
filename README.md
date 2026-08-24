# 📝 Task Manager

A full-stack Task Manager application built with **React**, **Node.js**, **Express**, **JWT authentication**, and **MySQL**.

Users can register, log in, and manage their own personal tasks through a protected dashboard — with full create, edit, delete, complete, search, and filter functionality.



---

## ✨ Features

- 🔐 User registration & login
- 🔑 JWT-based authentication
- 🛡️ Protected dashboard routes
- 🚪 Logout functionality
- ➕ Add tasks
- ✏️ Edit tasks
- 🗑️ Delete tasks
- ✅ Complete / undo tasks
- 🔍 Search tasks
- 🧮 Filter tasks
- 📊 Task statistics
- 👤 User-specific task lists
- 🗄️ MySQL database storage
- 🔒 Password hashing with bcrypt

---

## 🛠️ Technologies

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- MySQL
- dotenv
- CORS

---

## 📁 Project Structure

```
React/
│
├── task-manager/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── task-manager-server/          # Backend (Express + MySQL)
│   ├── db.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## 🗄️ Database

The application uses **MySQL**.

**Main tables:**
- `users`
- `tasks`

Users are connected to their tasks via a foreign key relationship:

```
users.id
   ↓
tasks.user_id
```

This ensures each user can only see and manage their own tasks.

### Schema

```sql
CREATE DATABASE IF NOT EXISTS task_manager;
USE task_manager;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

> 💡 Save this as `schema.sql` in `task-manager-server/` and run it with:
> `mysql -u root -p < schema.sql`

---

## ⚙️ Environment Variables

Create a `.env` file inside `task-manager-server/`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=task_manager
JWT_SECRET=your_secret_key
PORT=5000
```

> ⚠️ Do **not** upload `.env` to GitHub.

Make sure `.gitignore` contains:

```
node_modules/
.env
dist/
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm
- MySQL (v8 or higher recommended)

### Backend Setup

```bash
cd task-manager-server
npm install
node server.js
```

The API runs on: **http://localhost:5000**

### Frontend Setup

Open a second terminal:

```bash
cd task-manager
npm install
npm run dev
```

The frontend runs on: **http://localhost:5173** (default Vite port)

> Ensure the backend's CORS configuration allows requests from your frontend origin (e.g. `http://localhost:5173`).

---

## 🔐 Authentication Flow

```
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
Password verification (bcrypt)
   ↓
JWT generated
   ↓
JWT stored in localStorage
   ↓
Protected Dashboard
```

**For protected requests:**

```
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
```

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint             | Description         | Auth Required |
|--------|-----------------------|----------------------|----------------|
| POST   | `/api/auth/register`  | Register a new user | ❌ |
| POST   | `/api/auth/login`     | Log in and get a JWT | ❌ |

**Register — Request Body**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "yourpassword"
}
```

**Login — Request Body**
```json
{
  "email": "jane@example.com",
  "password": "yourpassword"
}
```

**Login — Response**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

### Tasks

All task endpoints require a valid JWT in the `Authorization` header:
`Authorization: Bearer <token>`

| Method | Endpoint          | Description          |
|--------|--------------------|------------------------|
| GET    | `/api/tasks`       | Get all tasks for the logged-in user |
| POST   | `/api/tasks`       | Create a new task |
| PUT    | `/api/tasks/:id`   | Update an existing task |
| DELETE | `/api/tasks/:id`   | Delete a task |

**Create Task — Request Body**
```json
{
  "title": "Finish README",
  "description": "Polish the project documentation",
  "completed": false
}
```

---

## 🔄 Git Workflow

After making changes:

```bash
git status
git add .
git commit -m "Describe your changes"
git push
```

---

## 👤 Author

**Rakshana Suresh**

---

## 📄 License

This project is created for educational purposes.