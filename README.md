# Task Management System

A full-stack Task Management application built using React, Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Get Current User Profile

### Authorization

* Role-Based Access Control (Admin/User)
* Users can access only their own tasks
* Admin can access all tasks

### Task Management

* Create Task
* View Tasks
* Update Task
* Delete Task
* Pagination Support

## Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

## Project Structure

```bash
Frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── context/
│   ├── services/
│   └── App.jsx

Backend/
├── modules/
├── common/
├── config/
└── index.js
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the backend root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
```

## API Endpoints

### Authentication

```http
POST /user/api/v1/auth/register
POST /user/api/v1/auth/login
GET  /user/api/v1/auth/me
```

### Tasks

```http
POST   /task/api/v1/tasks
GET    /task/api/v1/tasks
GET    /task/api/v1/tasks/:id
PATCH  /task/api/v1/tasks/:id
DELETE /task/api/v1/tasks/:id
```

## Author

Harsh Vardhan
