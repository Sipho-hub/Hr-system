// middleware/roleMiddleware.js

// roles = array of allowed roles
// Example: ["Manager", "Admin"]
const checkRole = (roles) => {

    // Return middleware function
    return (req, res, next) => {

        // req.user was added by authMiddleware
        if (!req.user) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        // Check if user's role is allowed
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied: insufficient permissions"
            });
        }

        // If role is allowed, continue
        next();
    };
};

module.exports = checkRole;
