/***************************************************
 * GLOBAL STATE
 ***************************************************/

// Stores all employees fetched from backend
// Used to render dashboard UI
let employees = [];


/***************************************************
 * AUTH HELPER
 ***************************************************/

// Returns headers with JWT token for protected routes
function authHeaders() {
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
    };
}


/***************************************************
 * MODAL CONTROLS
 ***************************************************/

// Open Add Employee modal
function openModal() {
    document.getElementById("addModal").style.display = "flex";
}

// Close Add Employee modal
function closeModal() {
    document.getElementById("addModal").style.display = "none";
}


/***************************************************
 * REGISTER USER
 ***************************************************/

async function registerUser() {
    try {
        // Get input values from register form
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Basic frontend validation
        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        // Send registration request to backend
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        // Handle backend errors
        if (!res.ok) {
            alert(data.msg || "Registration failed");
            return;
        }

        alert("Registration successful. Please login.");
        window.location.href = "/login.html";

    } catch (err) {
        console.error("Register error:", err);
        alert("Something went wrong");
    }
}


/***************************************************
 * LOGIN USER
 ***************************************************/

async function loginUser() {
    try {
        // Get login form values
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Send login request
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        // If login fails
        if (!res.ok) {
            alert(data.msg || "Login failed");
            return;
        }

        // Save JWT token (used for auth middleware)
        localStorage.setItem("token", data.token);

        // Redirect to dashboard
        window.location.href = "/dashboard.html";

    } catch (err) {
        console.error("Login error:", err);
        alert("Login failed");
    }
}


/***************************************************
 * EMPLOYEE MANAGEMENT
 ***************************************************/

// Add new employee
async function addEmployee() {
    const name = document.getElementById("empName").value;
    const role = document.getElementById("empRole").value;
    const department = document.getElementById("empDepartment").value;
    const status = document.getElementById("empStatus").value;

    const res = await fetch("http://localhost:5000/api/employees", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ name, role, department, status })
    });

    if (res.ok) {
        fetchEmployees();  // reload data
        closeModal();      // close modal
    } else {
        alert("Error adding employee");
    }
}

// Fetch employees from backend
async function fetchEmployees() {
    const res = await fetch("http://localhost:5000/api/employees", {
        headers: authHeaders()
    });

    employees = await res.json();
    updateDashboard();
}


/***************************************************
 * DASHBOARD UI UPDATE
 ***************************************************/

function updateDashboard() {
    const list = document.getElementById("employeeList");
    list.innerHTML = "";

    let departments = new Set();
    let activeCount = 0;

    employees.forEach(emp => {
        departments.add(emp.department);
        if (emp.status === "Active") activeCount++;

        list.innerHTML += `
            <tr>
                <td>${emp.name}</td>
                <td>${emp.role}</td>
                <td>${emp.department}</td>
                <td>${emp.status}</td>
            </tr>
        `;
    });

    document.getElementById("totalEmployees").innerText = employees.length;
    document.getElementById("departmentsCount").innerText = departments.size;
    document.getElementById("activeEmployees").innerText = activeCount;
}


/***************************************************
 * LEAVE MANAGEMENT
 ***************************************************/

// Fetch leave requests
async function fetchLeaves() {
    const res = await fetch("http://localhost:5000/api/leaves", {
        headers: authHeaders()
    });

    const leaves = await res.json();
    const tbody = document.getElementById("leaveList");
    tbody.innerHTML = "";

    leaves.forEach(leave => {
        tbody.innerHTML += `
            <tr>
                <td>${leave.employee}</td>
                <td>${leave.type}</td>
                <td>${leave.from}</td>
                <td>${leave.to}</td>
                <td>
                    <span class="badge ${leave.status.toLowerCase()}">
                        ${leave.status}
                    </span>
                </td>
                <td>
                    ${
                        leave.status === "Pending"
                        ? `
                            <button onclick="approveLeave('${leave._id}')">Approve</button>
                            <button onclick="rejectLeave('${leave._id}')">Reject</button>
                          `
                        : "-"
                    }
                </td>
            </tr>
        `;
    });
}

// Approve leave
async function approveLeave(id) {
    await fetch(`http://localhost:5000/api/leaves/${id}/approve`, {
        method: "PUT",
        headers: authHeaders()
    });

    fetchLeaves();
}

// Reject leave
async function rejectLeave(id) {
    await fetch(`http://localhost:5000/api/leaves/${id}/reject`, {
        method: "PUT",
        headers: authHeaders()
    });

    fetchLeaves();
}


/***************************************************
 * PAGE LOAD AUTH CHECK
 ***************************************************/

document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");

    // If user is not logged in, redirect to login
    if (!token && !window.location.pathname.includes("login")) {
        window.location.href = "/login.html";
        return;
    }

    // Load data depending on page
    if (document.getElementById("employeeList")) fetchEmployees();
    if (document.getElementById("leaveList")) fetchLeaves();
});
