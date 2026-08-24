require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;


// ==========================
// REGISTER
// ==========================

app.post("/api/auth/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        if (password.length < 6) {

            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        // Check whether user already exists
        const [existingUsers] = await db.execute(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {

            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword =
            await bcrypt.hash(password, 10);

        // Insert user
        await db.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [
                name,
                email,
                hashedPassword
            ]
        );

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {

        console.error(
            "Register error:",
            error
        );

        res.status(500).json({
            message: "Server error"
        });
    }
});


// ==========================
// LOGIN
// ==========================

app.post("/api/auth/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user
        const [users] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // Compare password
        const passwordMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!passwordMatch) {

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Create JWT
        const token = jwt.sign(

            {
                id: user.id,
                email: user.email
            },

            JWT_SECRET,

            {
                expiresIn: "1h"
            }
        );

        res.json({

            message: "Login successful",

            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        console.error(
            "Login error:",
            error
        );

        res.status(500).json({
            message: "Server error"
        });
    }
});


// ==========================
// AUTH MIDDLEWARE
// ==========================

function authenticateToken(req, res, next) {

    const authHeader =
        req.headers.authorization;

    const token =
        authHeader &&
        authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({
            message: "Access denied. Please login."
        });
    }

    jwt.verify(
        token,
        JWT_SECRET,
        (error, user) => {

            if (error) {

                return res.status(403).json({
                    message: "Invalid or expired token"
                });
            }

            req.user = user;

            next();
        }
    );
}


// ==========================
// GET TASKS
// ==========================

app.get(
    "/api/tasks",
    authenticateToken,
    async (req, res) => {

        try {

            const [tasks] = await db.execute(
                `SELECT *
                 FROM tasks
                 WHERE user_id = ?
                 ORDER BY id DESC`,
                [
                    req.user.id
                ]
            );

            res.json(tasks);

        } catch (error) {

            console.error(
                "Get tasks error:",
                error
            );

            res.status(500).json({
                message: "Server error"
            });
        }
    }
);


// ==========================
// CREATE TASK
// ==========================

app.post(
    "/api/tasks",
    authenticateToken,
    async (req, res) => {

        try {

            const { title } = req.body;

            if (!title || !title.trim()) {

                return res.status(400).json({
                    message: "Title is required"
                });
            }

            const cleanTitle =
                title.trim();

            // Create task for logged-in user
            const [result] = await db.execute(
                `INSERT INTO tasks
                 (user_id, title, completed)
                 VALUES (?, ?, ?)`,
                [
                    req.user.id,
                    cleanTitle,
                    false
                ]
            );

            // Get newly created task
            const [newTask] = await db.execute(
                `SELECT *
                 FROM tasks
                 WHERE id = ?
                 AND user_id = ?`,
                [
                    result.insertId,
                    req.user.id
                ]
            );

            res.status(201).json(
                newTask[0]
            );

        } catch (error) {

            console.error(
                "Create task error:",
                error
            );

            res.status(500).json({
                message: "Server error"
            });
        }
    }
);


// ==========================
// UPDATE TASK
// ==========================

app.put(
    "/api/tasks/:id",
    authenticateToken,
    async (req, res) => {

        try {

            const id =
                Number(req.params.id);

            const {
                title,
                completed
            } = req.body;

            // Update only if task belongs
            // to logged-in user
            const [result] = await db.execute(
                `UPDATE tasks
                 SET
                    title = COALESCE(?, title),
                    completed = COALESCE(?, completed)
                 WHERE id = ?
                 AND user_id = ?`,
                [
                    title !== undefined
                        ? title.trim()
                        : null,

                    completed !== undefined
                        ? completed
                        : null,

                    id,

                    req.user.id
                ]
            );

            if (result.affectedRows === 0) {

                return res.status(404).json({
                    message: "Task not found"
                });
            }

            // Get updated task
            const [tasks] = await db.execute(
                `SELECT *
                 FROM tasks
                 WHERE id = ?
                 AND user_id = ?`,
                [
                    id,
                    req.user.id
                ]
            );

            res.json(
                tasks[0]
            );

        } catch (error) {

            console.error(
                "Update task error:",
                error
            );

            res.status(500).json({
                message: "Server error"
            });
        }
    }
);


// ==========================
// DELETE TASK
// ==========================

app.delete(
    "/api/tasks/:id",
    authenticateToken,
    async (req, res) => {

        try {

            const id =
                Number(req.params.id);

            // Delete only user's own task
            const [result] = await db.execute(
                `DELETE FROM tasks
                 WHERE id = ?
                 AND user_id = ?`,
                [
                    id,
                    req.user.id
                ]
            );

            if (result.affectedRows === 0) {

                return res.status(404).json({
                    message: "Task not found"
                });
            }

            res.json({
                message: "Task deleted"
            });

        } catch (error) {

            console.error(
                "Delete task error:",
                error
            );

            res.status(500).json({
                message: "Server error"
            });
        }
    }
);


// ==========================
// TEST DATABASE CONNECTION
// ==========================

async function testDatabase() {

    try {

        const connection =
            await db.getConnection();

        console.log(
            "MySQL connected successfully"
        );

        connection.release();

    } catch (error) {

        console.error(
            "MySQL connection failed:",
            error.message
        );
    }
}


// ==========================
// SERVER
// ==========================

app.listen(5000, () => {

    console.log(
        "Task Manager API running on http://localhost:5000"
    );

    testDatabase();
});