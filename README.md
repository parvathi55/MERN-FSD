# MERN Stack Development – Exercises

This repository contains five practical exercises focused on learning and implementing MERN Stack technologies: MongoDB, Express.js, React.js, and Node.js. Each exercise covers different concepts of application development, including user management, authentication, request management, frontend development, and workflow implementation.

## Technologies Used

- **MongoDB** – NoSQL database for storing application data.
- **Express.js** – Backend framework for building REST APIs.
- **React.js** – Frontend library for developing user interfaces.
- **Node.js** – JavaScript runtime for backend development.
- **Mongoose** – MongoDB object modeling.
- **JavaScript** – Programming language used across the stack.
- **Git and GitHub** – Version control and source code management.

---

# Exercise 01 – MERN User Management

**Folder:** `01-MERN-USER-MANAGEMENT-EXERCISE`

## 1. Project Overview

The MERN User Management application focuses on managing user information through a web application. It introduces the fundamentals of connecting a React frontend with a Node.js and Express backend and storing user data in MongoDB.

## 2. Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- npm

## 3. Features

1. Manage user information through the application.
2. Create and store user records.
3. Retrieve user information from MongoDB.
4. Update existing user details.
5. Delete user records when required.
6. Connect frontend operations with backend APIs.

## 4. Project Structure

```text
01-MERN-USER-MANAGEMENT-EXERCISE/
├── client/
│   └── React frontend application
├── server/
│   ├── Database configuration
│   ├── Models
│   ├── Routes
│   ├── Controllers
│   └── Server configuration
└── README.md
```

## 5. How It Works

1. The user interacts with the React frontend.
2. The frontend sends requests to the Express backend.
3. The backend processes the requested user operation.
4. MongoDB stores or retrieves the required user information.

## 6. Learning Outcomes

1. Understanding the MERN Stack architecture.
2. Connecting React applications with backend APIs.
3. Performing basic CRUD operations.
4. Working with MongoDB and Mongoose.

---

# Exercise 02 – MERN JWT Authentication

**Folder:** `02-MERN-JWT-AUTH-EXERCISE`

## 1. Project Overview

The MERN JWT Authentication application focuses on implementing user authentication using JSON Web Tokens. It demonstrates how users can register, log in, and access protected backend resources through authentication and authorization mechanisms.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JSON Web Token (JWT)
- bcryptjs
- REST API

## 3. Features

1. Register new users with account details.
2. Authenticate users through login credentials.
3. Hash passwords before storing them.
4. Generate JWT tokens after successful authentication.
5. Verify tokens when accessing protected resources.
6. Restrict unauthorized access to protected routes.

## 4. Project Structure

```text
02-MERN-JWT-AUTH-EXERCISE/
├── client/
│   └── Frontend application
├── server/
│   ├── Database configuration
│   ├── Models
│   ├── Controllers
│   ├── Routes
│   ├── Authentication middleware
│   └── Utilities
└── README.md
```

## 5. How It Works

1. A new user registers with the required account details.
2. The backend hashes the password and stores user information.
3. During login, the backend verifies credentials and generates a JWT.
4. The token is verified before allowing access to protected resources.

## 6. Learning Outcomes

1. Understanding authentication and authorization.
2. Implementing JWT-based authentication.
3. Learning password hashing using bcryptjs.
4. Protecting backend routes using authentication middleware.

---

# Exercise 03 – MERN User Request Management

**Folder:** `03-MERN-USER-REQUEST-EXERCISE`

## 1. Project Overview

The MERN User Request Management application focuses on handling user authentication and request-related operations through a backend-driven application. It demonstrates how users and administrators interact with request data using REST APIs and MongoDB.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JSON Web Token (JWT)
- bcryptjs
- REST API

## 3. Features

1. Register and authenticate application users.
2. Manage user-related information through backend services.
3. Create and manage user requests.
4. Provide separate authentication and request-related routes.
5. Protect API operations using authentication middleware.
6. Support administrator-related operations through backend functionality.

## 4. Project Structure

```text
03-MERN-USER-REQUEST-EXERCISE/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── requestController.js
├── middleware/
│   └── Authentication and error handling
├── models/
│   ├── userModel.js
│   └── requestModel.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── requestRoutes.js
├── services/
│   ├── Authentication services
│   ├── User services
│   └── Request services
├── utils/
├── index.js
└── package.json
```

## 5. How It Works

1. The backend connects to MongoDB using Mongoose.
2. Users authenticate through the authentication APIs.
3. The request APIs process user request operations.
4. Controllers, services, models, and middleware work together to handle application logic.

## 6. Learning Outcomes

1. Understanding backend application architecture.
2. Organizing code using controllers, services, models, and routes.
3. Developing REST APIs for user and request management.
4. Implementing authentication and protected backend operations.

---

# Exercise 04 – MERN Authentication Frontend

**Folder:** `04-MERN-AUTH-FRONTEND-EXERCISE`

## 1. Project Overview

The MERN Authentication Frontend application focuses on developing a React-based user interface for authentication. It connects with backend authentication APIs and demonstrates frontend authentication state management, route protection, and dashboard navigation.

## 2. Technologies Used

- React.js
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS
- Node.js
- REST API

## 3. Features

1. Provide user registration and login pages.
2. Connect frontend authentication forms with backend APIs.
3. Manage authentication state using React Context.
4. Protect private pages using protected routes.
5. Restrict authenticated users from accessing public-only pages.
6. Display authenticated user information through a dashboard.

## 4. Project Structure

```text
04-MERN-AUTH-FRONTEND-EXERCISE/
├── public/
├── src/
│   ├── api/
│   │   ├── authApi.js
│   │   └── axiosClient.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── ProtectedRoute.jsx
│   │   └── PublicOnlyRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── vercel.json
├── package.json
└── index.html
```

## 5. How It Works

1. Users access the application through the React frontend.
2. Login and registration forms communicate with backend APIs using Axios.
3. AuthContext manages the application's authentication state.
4. React Router and route protection control access to different pages.

## 6. Learning Outcomes

1. Developing frontend applications using React and Vite.
2. Managing global authentication state using Context API.
3. Connecting frontend applications with backend APIs using Axios.
4. Implementing protected routes and frontend navigation.

---

# Exercise 05 – MERN Loan Request Workflow

**Folder:** `05-MERN-REQUEST-WORKFLOW-EXERCISE`

## 1. Project Overview

The MERN Loan Request Workflow application is a full-stack system that manages loan applications through different stages of a request lifecycle. It provides separate functionality for users and administrators, including draft management, loan submission, approval, rejection, and cancellation.

## 2. Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Axios
- JSON Web Token (JWT)
- bcryptjs
- Cookie-parser

## 3. Features

1. Register and log in as a USER or ADMIN.
2. Create, edit, and save loan applications as drafts.
3. Submit loan applications for administrator review.
4. View personal loan requests and their current status.
5. Allow administrators to approve or reject pending requests with remarks.
6. Support request cancellation, draft soft deletion, and stale-update conflict handling.

## 4. Project Structure

```text
05-MERN-REQUEST-WORKFLOW-EXERCISE/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── index.js
│   └── package.json
└── package.json
```

## 5. How It Works

1. Users register or log in through the authentication system.
2. Authenticated users create loan requests and save them as drafts or submit them.
3. Administrators review submitted requests and approve or reject them with remarks.
4. The system updates request statuses and handles cancellation, soft deletion, and conflicting updates.

## 6. Learning Outcomes

1. Building a complete MERN Stack application.
2. Implementing role-based authentication and authorization.
3. Managing multi-stage workflows and request status transitions.
4. Deploying frontend and backend applications using Vercel, Render, and MongoDB Atlas.

---

# Repository Structure

```text
MERN-FSD/
├── 01-MERN-USER-MANAGEMENT-EXERCISE/
├── 02-MERN-JWT-AUTH-EXERCISE/
├── 03-MERN-USER-REQUEST-EXERCISE/
├── 04-MERN-AUTH-FRONTEND-EXERCISE/
├── 05-MERN-REQUEST-WORKFLOW-EXERCISE/
└── README.md
```

## Overall Learning Progress

These five exercises demonstrate progressive learning of MERN Stack development, starting with user management and authentication, followed by backend request handling, frontend authentication, and a complete loan request workflow.

## Security Note

Environment variables and database credentials must be stored in local `.env` files. Never commit `.env` files, passwords, database credentials, or JWT secrets to GitHub.
