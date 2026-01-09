// Import bcrypt for hashing and comparing passwords securely
const bcrypt = require("bcryptjs");

// Import jsonwebtoken for creating and verifying JWT tokens
const jwt = require("jsonwebtoken");

// Import database connection (MySQL)
const db = require("../config/db");


// =======================
// REGISTER USER CONTROLLER
// =======================
exports.registerUser = async (req, res) => {
    try {
        // Extract name, email, and password from request body (sent from frontend)
        const { name, email, password } = req.body;

        // Check if any required field is missing
        if (!name || !email || !password) {
            // Stop execution and return error if validation fails
            return res.status(400).json({ msg: "All fields are required" });
        }

        // Check if a user with the same email already exists in the database
        const [existingUser] = await db.query(
            "SELECT * FROM users WHERE email = ?", // SQL query
            [email]                                // value replacing "?"
        );

        // If the email already exists, prevent duplicate registration
        if (existingUser.length > 0) {
            return res.status(400).json({ msg: "Email already registered" });
        }

        // Hash the password before saving it to the database
        // 10 = number of salt rounds (security level)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert the new user into the database with the hashed password
        await db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [name, email, hashedPassword]
        );

        // Send success response to frontend
        res.json({ msg: "User registered successfully" });

    } catch (error) {
        // Log error to server console for debugging
        console.error(error);

        // Send generic server error to frontend
        res.status(500).json({ msg: "Server error" });
    }
};


// ===================
// LOGIN USER CONTROLLER
// ===================
exports.loginUser = async (req, res) => {
    try {
        // Extract email and password from request body
        const { email, password } = req.body;

        // Check if email or password is missing
        if (!email || !password) {
            return res.status(400).json({ msg: "Email and password required" });
        }

        // Find user in database using email
        const [user] = await db.query(
            "SELECT * FROM users WHERE email = ?", // SQL query
            [email]                                // email value
        );

        // If no user is found, deny login
        if (user.length === 0) {
            return res.status(400).json({ msg: "User not found" });
        }

        // Compare entered password with hashed password stored in database
        const validPassword = await bcrypt.compare(
            password,           // password entered by user
            user[0].password    // hashed password from DB
        );

        // If password does not match, deny login
        if (!validPassword) {
            return res.status(400).json({ msg: "Invalid password" });
        }

        // =====================
        // CREATE JWT TOKEN
        // =====================
        const token = jwt.sign(
            {
                id: user[0].id,        // user ID (used later in middleware)
                email: user[0].email  // user email
            },
            process.env.JWT_SECRET,    // secret key used to sign the token
            {
                expiresIn: "7d"        // token expires after 7 days
            }
        );

        // Send success response to frontend
        res.json({
            msg: "Login successful",

            // JWT token sent to frontend (stored in localStorage or cookies)
            token,

            // User data sent for UI display (password excluded)
            user: {
                id: user[0].id,
                name: user[0].name,
                email: user[0].email
            }
        });

    } catch (error) {
        // Log unexpected errors
        console.error(error);

        // Return generic server error
        res.status(500).json({ msg: "Server error" });
    }
};
