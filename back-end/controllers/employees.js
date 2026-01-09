// Import the Employee model (this connects to the employees collection in MongoDB)
const Employee = require("../models/Employee");
const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");


// =======================
// GET all employees
// =======================
exports.getEmployees = async (req, res) => {
  try {
    // Find all employees in the database
    // .populate("department") replaces the department ID with the full department document
    const employees = await Employee.find().populate("department");

    // Send the list of employees back to the frontend as JSON
    res.json(employees);
  } catch (err) {
    // If something goes wrong, send an error with status 500 (server error)
    res.status(500).json({ message: err.message });
  }
};


// =======================
// POST add employee
// =======================
exports.addEmployee = async (req, res) => {
  // Create a new Employee object using the data sent by the frontend
  const employee = new Employee(req.body);

  try {
    // Save the new employee to MongoDB
    const newEmployee = await employee.save();

    // Send the saved employee back with status 201 (created)
    res.status(201).json(newEmployee);
  } catch (err) {
    // If validation or saving fails, return status 400 (bad request)
    res.status(400).json({ message: err.message });
  }
};


// =======================
// DELETE an employee
// =======================
exports.deleteEmployee = async (req, res) => {
  try {
    // Delete by ID (the frontend must send :id in the URL)
    const deleted = await Employee.findByIdAndDelete(req.params.id);

    // If no employee found with that ID
    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Success message
    res.json({ message: "Employee deleted" });
  } catch (err) {
    // If something breaks (invalid ID format, Mongo error)
    res.status(500).json({ message: err.message });
  }
};


// =======================
// UPDATE an employee
// =======================
exports.updateEmployee = async (req, res) => {
  try {
    // Find employee by ID and update with the data from req.body
    // { new: true } means return the updated document instead of the old one
    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // If employee not found
    if (!updated) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Send updated employee back
    res.json(updated);
  } catch (err) {
    // Any validation or update error
    res.status(400).json({ message: err.message });
  }
};
