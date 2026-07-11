# 📋 TaskFlow — MERN Stack Task Management System

A full-stack **Task Management System** built using the **MERN Stack (MongoDB, Express.js, React, Node.js)**. This application allows users to register, log in securely, and manage their daily tasks with priorities, due dates, and completion tracking — all through a clean, responsive interface.

This project was built as part of my placement preparation to demonstrate practical full-stack development skills, including authentication, RESTful API design, and modern frontend architecture.

🔗  **Live Demo:** [https://taskmangmentsystem.netlify.app](https://taskmangmentsystem.netlify.app)
🔗 **Backend API:** [https://task-management-system-xj7j.onrender.com](https://task-management-system-xj7j.onrender.com)


> ⚠️ Note: The backend is hosted on Render's free tier, which may take 30–50 seconds to "wake up" on the first request after inactivity.

---

## ✨ Features

### 🔐 Authentication
- User Registration with hashed passwords (bcrypt)
- Secure Login with JWT-based authentication
- Persistent login sessions (auto-login on refresh)
- Protected routes (redirects unauthenticated users)
- Logout functionality

### 📊 Dashboard
- Personalized welcome with user profile info
- Real-time task statistics: Total, Completed, and Pending tasks

### ✅ Task Management (CRUD)
- Create new tasks with title, description, priority, and due date
- View all tasks belonging to the logged-in user
- Update / Edit existing tasks
- Delete tasks with confirmation prompt
- Mark tasks as Complete / Incomplete via checkbox

### 🔍 Additional Functionality
- Debounced live search by task title
- Priority levels (Low / Medium / High) with color-coded badges
- Due date tracking with formatted display
- Fully responsive UI (plain CSS, no framework)

---

## 🛠️ Tech Stack

### Frontend
- **React 18** — Component-based UI library
- **React Router DOM** — Client-side routing
- **Axios** — Promise-based HTTP client with interceptors
- **Vite** — Fast build tool and dev server
- **Plain CSS** — Custom, framework-free styling

### Backend
- **Node.js** — JavaScript runtime environment
- **Express.js** — Minimal and flexible web framework
- **RESTful API architecture**

### Database
- **MongoDB** — NoSQL document database
- **Mongoose** — ODM for schema modeling and validation
- **MongoDB Atlas** — Cloud-hosted database

### Authentication & Security
- **JWT (jsonwebtoken)** — Stateless authentication tokens
- **bcryptjs** — Password hashing
- **CORS** — Cross-origin resource sharing configuration

### Deployment
- **Netlify** — Frontend hosting
- **Render** — Backend hosting

---

## 📁 Folder Structure

```
task-management-system/
│
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection logic
│   ├── controllers/
│   │   ├── authController.js      # Register/Login/Profile logic
│   │   └── taskController.js      # Task CRUD + stats logic
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   └── errorMiddleware.js     # Centralized error handling
│   ├── models/
│   │   ├── User.js                # User schema (with password hashing)
│   │   └── Task.js                # Task schema
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth endpoints
│   │   └── taskRoutes.js          # /api/tasks endpoints
│   ├── .env.example
│   ├── server.js                  # App entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axiosInstance.js   # Centralized Axios config + interceptors
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── PrivateRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx    # Global authentication state
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── Tasks.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB)
- [Git](https://git-scm.com)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-management-system.git
cd task-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder (use `.env.example` as reference):

```bash
cp .env.example .env
```

Fill in your own values (see [Environment Variables](#-environment-variables) below).

Start the backend server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`

### 4. Open the App

Visit `http://localhost:3000` in your browser, register a new account, and start managing tasks!

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend/` folder with the following variables:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port on which the Express server runs | `5000` |
| `MONGO_URI` | MongoDB connection string (Atlas or local) | `mongodb+srv://user:pass@cluster.mongodb.net/taskManagementDB` |
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens — should be long and random | `a1b2c3d4e5f6...` |
| `JWT_EXPIRE` | JWT token expiration duration | `7d` |
| `NODE_ENV` | Application environment | `development` or `production` |

> 🔒 **Never commit your `.env` file to version control.** It is already excluded via `.gitignore`.

For the frontend, an optional `.env` can be created inside `frontend/` for pointing to a deployed backend:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `https://your-backend.onrender.com/api` |

---

## 📡 API Endpoints

### 🔐 Authentication APIs

| Method | Route | Purpose | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Authenticate user and return JWT | Public |
| `GET` | `/api/auth/profile` | Get logged-in user's profile | Private |

### ✅ Task APIs

| Method | Route | Purpose | Access |
|---|---|---|---|
| `GET` | `/api/tasks` | Get all tasks for logged-in user (supports `?search=`) | Private |
| `GET` | `/api/tasks/stats` | Get task statistics (total/completed/pending) | Private |
| `POST` | `/api/tasks` | Create a new task | Private |
| `PUT` | `/api/tasks/:id` | Update an existing task | Private |
| `DELETE` | `/api/tasks/:id` | Delete a task | Private |

> **Private** routes require a valid JWT sent as: `Authorization: Bearer <token>`

---

---

## 🚀 Future Improvements

- [ ] Email notifications / reminders for upcoming due dates
- [ ] In-app / push notifications for task deadlines
- [ ] Dark mode toggle
- [ ] Pagination for large task lists
- [ ] Advanced filtering (by priority, due date range, completion status)
- [ ] Drag-and-drop Kanban board view
- [ ] Task categories/labels/tags
- [ ] Sub-tasks / checklists within a task
- [ ] User profile editing and avatar upload
- [ ] Unit and integration testing (Jest, React Testing Library)
- [ ] Refresh token mechanism for enhanced session security
- [ ] Rate limiting and enhanced API security (Helmet.js)

---

## 🎯 Learning Outcomes

Building this project helped me strengthen my understanding of:

- **Full-stack architecture** — how frontend, backend, and database layers communicate via REST APIs
- **Authentication & Security** — implementing JWT-based stateless auth and password hashing with bcrypt
- **RESTful API design** — structuring routes, controllers, and middleware following industry conventions
- **Database modeling** — designing MongoDB schemas with Mongoose, including relationships (User → Tasks)
- **State management in React** — using Context API and Hooks (`useState`, `useEffect`, `useCallback`) for global and local state
- **Protected routing** — implementing client-side route guards based on authentication status
- **Middleware patterns** — request interception for auth verification and centralized error handling
- **API consumption** — using Axios interceptors for automatic token attachment and global error handling
- **Deployment workflows** — deploying a decoupled frontend (Netlify) and backend (Render) with environment-based configuration
- **Clean code practices** — modular file structure, separation of concerns, and meaningful commit history

---



---

## 👤 Author

Md Mehtab

- 💼 LinkedIn:https://www.linkedin.com/in/md-mehtab?utm_source=share_via&utm_content=profile&utm_medium=member_android
- 📧 Email: mdmehtab450@gmail.com

---
##📄 License

This project is open source and available under the MIT License.
