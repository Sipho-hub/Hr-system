// models/User.js
const mongoose = require("mongoose");

// This schema defines what a User looks like in the database
const userSchema = new mongoose.Schema({

    // User's full name
    name: {
        type: String,
        required: true
    },

    // User's email (used for login)
    email: {
        type: String,
        required: true,
        unique: true
    },

    // Password (should be hashed in real apps)
    password: {
        type: String,
        required: true
    },

    // Role determines what the user can do in the system
    role: {
        type: String,

        // Only these values are allowed
        enum: ["Employee", "Manager", "Admin"],

        // Default role when a user is created
        default: "Employee"
    }

}, { timestamps: true });

// Export the model so we can use it elsewhere
module.exports = mongoose.model("User", userSchema);
