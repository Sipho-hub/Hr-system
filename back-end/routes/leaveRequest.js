// routes/leaveRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const {
    createLeave,
    cancelLeave,
    approveLeave,
    rejectLeave
} = require("../controllers/leaveController");

// ---------------- EMPLOYEE ROUTES ----------------

// Employee can apply for leave
router.post(
    "/leaves",
    auth,                      // must be logged in
    checkRole(["Employee"]),   // must be Employee
    createLeave
);

// Employee can cancel their own leave
router.put(
    "/leaves/:id/cancel",
    auth,
    checkRole(["Employee"]),
    cancelLeave
);

// ---------------- MANAGER & ADMIN ROUTES ----------------

// Manager or Admin can approve leave
router.put(
    "/leaves/:id/approve",
    auth,
    checkRole(["Manager", "Admin"]),
    approveLeave
);

// Manager or Admin can reject leave
router.put(
    "/leaves/:id/reject",
    auth,
    checkRole(["Manager", "Admin"]),
    rejectLeave
);

module.exports = router;

