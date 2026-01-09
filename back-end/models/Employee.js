// Import mongoose so we can create schemas and models
const mongoose = require('mongoose');

// Create a new schema (this defines the structure of documents in the "employees" collection)
const employeeSchema = new mongoose.Schema({
  
  // Employee name must be a string and is required
  name: { type: String, required: true },

  // Employee role/job position (also required)
  role: { type: String, required: true },

  // Employee department (for now stored as a simple string, also required)
  department: { type: String, required: true },

  // Employee status (Active, On Leave, etc.), also required
  status: { type: String, required: true }
});

// Export the model so it can be used in controllers
// 'employee' is the name of the collection in MongoDB (it auto-pluralizes to "employees")
module.exports = mongoose.model('employee', employeeSchema);


//The backend database schema (model) tells MongoDB which field names to use.

const leaveSchema = new mongoose.Schema({
    employee: String,
    type: String,
    from: String,
    to: String,
    status: {
        type: String,
        default: "Pending"
    }
});

module.exports = mongoose.model("Leave", leaveSchema);
