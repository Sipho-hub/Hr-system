# HR Management System

A full-stack **HR Management System** that allows organizations to manage employees, departments, and leave requests through a secure dashboard. The system includes authentication, role-based access control, and REST API integration.

---

## Project Overview

This project helps HR departments manage employee information and leave requests efficiently. Administrators can manage employee records while employees can submit and track their leave requests.

The system demonstrates **full‑stack development skills**, including backend API development, database integration, authentication, and frontend dashboard interaction.

---

## Features

### User Authentication
- Secure login system
- Password hashing
- JWT-based authentication
- Protected routes

### Role-Based Access Control
- Admin and Employee roles
- Admin can manage employees
- Employees can submit leave requests

### Employee Management
- Add employees
- View employee list
- Update employee information
- Delete employees

### Leave Request System
- Employees submit leave requests
- HR/Admin can view requests
- Leave tracking functionality

### Dashboard
- User login interface
- HR management dashboard
- Employee and department pages

---

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Security
- JWT Authentication
- bcryptjs

### Other Tools
- dotenv
- CORS

---

## Project Structure

```
backend
│
├── config
│   └── db.js
│
├── controllers
│
├── middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models
│
├── routes
│
└── server.js
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/hr-management-system.git
```

### 2. Navigate into the project folder

```bash
cd hr-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Run the server

```bash
npm start
```

Server will run at:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

```
POST /api/auth/login
POST /api/auth/register
```

### Employees

```
GET /api/employees
POST /api/employees
PUT /api/employees/:id
DELETE /api/employees/:id
```

### Leave Requests

```
POST /api/leaveRequest
GET /api/leaveRequest
```

---

## Learning Outcomes

This project demonstrates:

- Building RESTful APIs
- Backend development with Node.js
- Database integration with MongoDB
- Authentication and authorization
- Full‑stack application structure
- API communication using Fetch

---

## Future Improvements

- Email notifications for leave approval
- File upload for employee documents
- Pagination and filtering
- Admin analytics dashboard
- Deployment to cloud platforms

---

## Author

**Sipho Gcilishe**  
Aspiring Software Developer focused on full‑stack development and backend systems.
