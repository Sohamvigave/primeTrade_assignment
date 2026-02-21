# PrimeTrade Assignment - Full Stack MERN Application

## Project Overview

This project is a full-stack web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It demonstrates authentication, role-based access control, and CRUD operations with a scalable backend architecture and a simple frontend UI.

---

## Tech Stack

### Backend:

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (Authentication)
* bcrypt.js (Password hashing)

### Frontend:

* React.js
* Axios

---

## Features

### Authentication

* User Registration
* User Login with JWT
* Password hashing using bcrypt

### Authorization

* Role-based access (User / Admin)
* Protected routes using middleware

### Task Management (CRUD)

* Create Task
* Get User-specific Tasks
* Update Task
* Delete Task

### Frontend

* Register & Login UI
* Token storage (localStorage)
* Fetch and display tasks
* Create tasks from UI

---

## Project Structure

```
primetrade-assignment/
│── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│
│── frontend/
│   ├── src/
│   │   └── App.js
│
│── README.md
```

---

## Setup Instructions

### 1️ Clone Repository

```
git clone <your-repo-link>
cd primetrade-assignment
```

---

### 2️ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

---

### 3️ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## API Endpoints

### Auth Routes:

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

### Task Routes:

* `GET /api/tasks` → Get tasks (Protected)
* `POST /api/tasks` → Create task (Protected)
* `PUT /api/tasks/:id` → Update task
* `DELETE /api/tasks/:id` → Delete task

---

## Security Features

* JWT-based authentication
* Password hashing (bcrypt)
* Protected routes with middleware
* Role-based authorization

---

## Scalability Notes

* Backend structured using MVC architecture for scalability
* Can be extended into microservices architecture
* Redis can be added for caching
* Load balancing can be applied for high traffic
* MongoDB indexing can improve query performance

---

## Screenshots (Optional)

(Add screenshots of UI here)

---

## Author

Soham

---

## Submission

GitHub Repository Link: <your-link>
