require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();


// Connect to MongoDB
connectDB(); // 

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/employees", require("./routes/employees"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/leave", require("./routes/leaveRequest"));
//app.use("/api/stats", require("./routes/stats"));

app.listen(5000, () => console.log("Server running on port 5000"));
