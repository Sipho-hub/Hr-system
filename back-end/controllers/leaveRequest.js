// controllers/leaveController.js
const Leave = require("../models/Leave");

/**
 * Employee creates leave request
 */
exports.createLeave = async (req, res) => {
    try {
        const leave = await Leave.create({
            employeeId: req.user._id, // logged-in user
            leaveType: req.body.leaveType,
            startDate: req.body.startDate,
            endDate: req.body.endDate,
            reason: req.body.reason
        });

        res.status(201).json(leave);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/**
 * Manager approves leave
 */
exports.approveLeave = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);

        if (!leave)
            return res.status(404).json({ message: "Leave not found" });

        if (leave.status !== "Pending")
            return res.status(400).json({ message: "Leave already processed" });

        leave.status = "Approved";

leave.approvedBy = req.user._id; // manager/admin ID
    leave.approvedAt = new Date();

        await leave.save();

        res.json({ message: "Leave approved", leave });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Manager rejects leave
 */
exports.rejectLeave = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);

        if (!leave)
            return res.status(404).json({ message: "Leave not found" });

        if (leave.status !== "Pending")
            return res.status(400).json({ message: "Leave already processed" });

        leave.status = "Rejected";
        leave.approvedBy = req.user._id; // manager/admin ID
    leave.approvedAt = new Date();

        await leave.save();

        res.json({ message: "Leave rejected", leave });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Employee cancels their leave
 */
exports.cancelLeave = async (req, res) => {
    try {
        // 1️⃣ Find leave by ID
        const leave = await Leave.findById(req.params.id);

        // 2️⃣ If leave does not exist
        if (!leave)
            return res.status(404).json({ message: "Leave not found" });

        // 3️⃣ Ensure employee owns this leave
        if (leave.employeeId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to cancel this leave"
            });
        }

        // 4️⃣ Only pending leave can be cancelled
        if (leave.status !== "Pending") {
            return res.status(400).json({
                message: "Only pending leave can be cancelled"
            });
        }

        // 5️⃣ Update status
        leave.status = "Cancelled";
        leave.cancelledAt = new Date(); // optional but good practice

        // 6️⃣ Save changes
        await leave.save();

        // 7️⃣ Respond
        res.json({
            message: "Leave cancelled successfully",
            leave
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Get all leave requests (Admin / Manager)
 */
exports.getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find().populate("employeeId", "name email");
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
  

