# Backend Developer Intern Assignment

## Overview
This project implements a scalable REST API with authentication and task management.
It also includes a basic frontend UI to interact with and test the backend APIs.

The backend is the primary focus, with secure authentication, protected routes, and a modular structure designed for scalability.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (HTTP-only cookies)
- **Frontend:** React.js
- **State Management:** Redux Toolkit

---

## Features

### Authentication
- User registration with password hashing (bcrypt)
- User login with JWT authentication
- Secure JWT handling using HTTP-only cookies

### Authorization
- All task-related APIs are protected using JWT authentication middleware
- Role-based access is supported via user roles (`user` / `admin`)
- Normal users can manage only their own tasks
- Admin users have elevated permissions (backend enforced)

### Task Management
- Create task
- View user-specific tasks
- Delete task

### API Versioning
- All APIs are versioned under `/api/v1`

### Error Handling & Validation
- Centralized error handling middleware
- Proper HTTP status codes
- Input validation at controller/service level

---

## Frontend
- Simple React UI
- User registration & login
- Authenticated dashboard
- CRUD operations on tasks
- Success and error messages based on API responses

---

## Security Practices
- Password hashing using bcrypt
- JWT-based authentication
- HTTP-only cookies for token storage
- Protected backend routes

---

## API Documentation

- A Postman collection is included in the repository  
  (`Backend-Assignment-Postman-Collection.json`)
- The collection documents all authentication and task management APIs
- Authentication for protected routes is handled via HTTP-only cookies after login

---

## Scalability Notes
- Modular folder structure for easy feature expansion
- Can be scaled further using:
  - Redis caching
  - Docker containerization
  - Microservices architecture

---

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev


## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongo_uri
SECRET_KEY=your_jwt_secret

