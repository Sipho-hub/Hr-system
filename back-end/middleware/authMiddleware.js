// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authMiddleware = async (req, res, next) => {

    try {
        // Get token from request headers
        // Example: Authorization: Bearer eyJhbGci...
        const token = req.headers.authorization?.split(" ")[1];

        // If no token, user is not logged in
        if (!token) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        // Verify token and decode payload
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user linked to this token
        req.user = await User.findById(decoded.id).select("-password");

        // Move to the next middleware or controller
        next();

    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = authMiddleware;
