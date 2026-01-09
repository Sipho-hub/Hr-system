const express = require("express");
// Simple: Import Express so we can create a router.
// Detail: We only need the router feature from Express here, not a whole app.
const router = express.Router();
//Simple: Create a router object.
//Detail: router groups related routes together and can be mounted on a path (done in server.js).
const {
    getEmployees,
    addEmployee,
    deleteEmployee,
    updateEmployee
} = require("../controllers/employees");


// This imports functions from the employeesController.js file.
// These functions contain the logic for each API operation.

//It’s using destructuring, meaning:

//getEmployees → function that returns all employees

//addEmployee → function that saves a new employee

//deleteEmployee → function that removes an employee

//updateEmployee → function that edits an employee


router.get("/", getEmployees);

//✔ When the client sends a GET request to /api/employees/,
//✔ Run the getEmployees function.
//✔ Example: fetching all employees.

router.post("/", addEmployee);

//When the client sends a POST request to /api/employees/,
//✔ Run the addEmployee function.
//✔ Example: adding a new employee.

router.delete("/:id", deleteEmployee);
router.put("/:id", updateEmployee);

module.exports = router;
