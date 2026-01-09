// models/Leave.js
const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
{
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    leaveType: {
        type: String,
        enum: ["Sick", "Annual", "Unpaid"],
        required: true
    },

    startDate: Date,
    endDate: Date,

    reason: String,

    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected", "Cancelled"],
        default: "Pending"
    }
},
{ timestamps: true }
);

module.exports = mongoose.model("Leave", leaveSchema);
