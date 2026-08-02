# 📋 Task Management System

A full-stack Task Management System built with **Spring Boot**, **Angular**, **PostgreSQL**, **JWT Authentication**, **Docker**, and **BDD Testing (Cucumber)**.

This project allows users to register, log in securely, and manage their own tasks through a modern Angular interface connected to a RESTful Spring Boot backend.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption using BCrypt
- Role-based User Entity

---

## Task Management

- Create Task
- View All Tasks
- View Task Details
- Update Task
- Delete Task
- Search Tasks
- Filter Tasks by Status
- Dashboard with Statistics

---

## Dashboard

Displays

- Total Tasks
- Completed Tasks
- Todo Tasks
- In Progress Tasks
- Recent Tasks

---

## Backend Features

- Spring Boot REST API
- Spring Security
- JWT Authentication
- Spring Data JPA
- PostgreSQL
- Validation
- Exception Handling
- Layered Architecture
- DTO Pattern

---

## Frontend Features

- Angular 21
- Angular Material
- Reactive Forms
- Routing
- Standalone Components
- Responsive UI

---

## Testing

BDD Testing using

- Cucumber
- JUnit

---

## Docker Support

Includes

- Backend Dockerfile
- Frontend Dockerfile
- docker-compose.yml

---

# 🛠️ Tech Stack

## Backend

- Java 21
- Spring Boot 4
- Spring Security
- Spring Data JPA
- JWT
- PostgreSQL
- Maven

## Frontend

- Angular 21
- Angular Material
- TypeScript
- HTML
- CSS

## Testing

- Cucumber
- JUnit

## Tools

- IntelliJ IDEA
- VS Code
- Postman
- Git
- GitHub
- Docker Desktop
- dbdiagram.io

---

# 📂 Project Structure

```
Task-Management-System
│
├── backend
│
├── frontend
│
├── docs
│   └── screenshots
│
├── docker-compose.yml
│
└── README.md
```

---

# 🗄️ Database Design

## Entity Relationship Diagram

![ERD](docs/erd.png)

---

# 🖼️ Screenshots

## Login

![Login](docs/screenshots/login.png)

---

## Register

![Register](docs/screenshots/register.png)

---

## Dashboard

![Dashboard](docs/screenshots/dashboard.png)

---

## Tasks

![Tasks](docs/screenshots/tasks.png)

---

## Create Task

![Create Task](docs/screenshots/create-task.png)

---

## Edit Task

![Edit Task](docs/screenshots/edit-task.png)

---

# 🧪 BDD Testing

The project includes Cucumber feature files covering

- User Authentication
- Task CRUD Operations

Feature files are located under

```
src/test/resources/features
```

---

# 🔐 Authentication

Authentication is implemented using JWT.

Workflow

1. Register User
2. Login
3. Receive JWT Token
4. Send JWT Token in Authorization Header
5. Access Protected APIs

---

# 📡 REST API

## Authentication

```
POST /api/auth/register
POST /api/auth/login
```

## Tasks

```
GET    /api/tasks
GET    /api/tasks/{id}
POST   /api/tasks
PUT    /api/tasks/{id}
DELETE /api/tasks/{id}
```

---

# 🐳 Docker

The project includes Docker support.

Files included

- backend/Dockerfile
- frontend/Dockerfile
- docker-compose.yml

Build

```bash
docker compose build
```

Run

```bash
docker compose up
```

---

# ⚙️ Running Locally

## Backend

```bash
cd backend
./mvnw spring-boot:run
```

or

```bash
mvn spring-boot:run
```

---

## Frontend

```bash
cd frontend
npm install
npm start
```

Frontend

```
http://localhost:4200
```

Backend

```
http://localhost:8080
```

---

# 📌 Future Improvements

- Email Verification
- Forgot Password
- Task Categories
- File Attachments
- Due Date Notifications
- Admin Dashboard
- Dark / Light Theme

---

# 👨‍💻 Author

Ahmed Elkhawaga

Computer Engineering Student

Arab academy for science and technology

GitHub:
https://github.com/ahmedelkhawaga174