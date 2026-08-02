# 📋 Task Management System

A full-stack **Task Management System** built with **Spring Boot**, **Angular**, **PostgreSQL**, **Spring Security**, **JWT Authentication**, **Docker**, and **BDD Testing (Cucumber)**.

This project was developed as part of the Software Internship Mini Project to demonstrate backend development, frontend development, authentication, database integration, testing, DevOps, and clean software architecture.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption using BCrypt
- Secure REST APIs using Spring Security

---

## Task Management

- Create Task
- View All Tasks
- View Task Details
- Update Task
- Delete Task
- Search Tasks
- Filter Tasks by Status
- Filter Tasks by Priority

Each authenticated user can manage only their own tasks.

---

## Dashboard

The dashboard provides an overview of the user's tasks, including:

- Total Tasks
- Completed Tasks
- Todo Tasks
- In Progress Tasks
- Recent Tasks

---

# 🛠️ Technology Stack

## Backend

- Java 21
- Spring Boot 4
- Spring Security
- Spring Data JPA
- Hibernate
- PostgreSQL
- JWT
- Maven

---

## Frontend

- Angular 21
- Angular Material
- TypeScript
- HTML5
- CSS3
- Reactive Forms
- Standalone Components

---

## Testing

- Cucumber
- JUnit

---

## DevOps & Tools

- Git
- GitHub
- GitHub Actions
- Docker
- Docker Compose
- Postman
- IntelliJ IDEA
- Visual Studio Code
- dbdiagram.io

---

# 🏗️ Architecture

The application follows a layered architecture to ensure clean separation of responsibilities.

```
                    Angular Frontend
                           │
                    HTTP REST Requests
                           │
                           ▼
                Spring Boot REST API
                           │
                  Spring Security (JWT)
                           │
                 Controller Layer
                           │
                   Service Layer
                           │
                 Repository Layer
                           │
                      PostgreSQL
```

The backend follows the standard:

```
Controller
      ↓
Service
      ↓
Repository
      ↓
Database
```

architecture to improve maintainability and scalability.

---

# 🎯 Design Patterns Used

## Dependency Injection

Spring Boot manages controllers, services, and repositories using Dependency Injection.

---

## Repository Pattern

Spring Data JPA repositories abstract all database operations.

---

## DTO Pattern

Request and response DTOs separate API models from persistence models.

---

## Singleton Pattern

Spring Beans are managed as singleton instances by default.

---

# 📦 External Libraries

| Library | Purpose |
|----------|---------|
| Spring Security | Authentication & Authorization |
| JJWT | JWT Token Generation & Validation |
| Spring Data JPA | ORM & Repository Layer |
| PostgreSQL Driver | Database Connectivity |
| Angular Material | UI Components |
| Cucumber | BDD Testing |
| JUnit | Unit & Integration Testing |

---

# 📂 Project Structure

```
Task-Management-System
│
├── backend
│   ├── src
│   ├── pom.xml
│   ├── Dockerfile
│   ├── mvnw
│   └── ...
│
├── frontend
│   ├── src
│   ├── package.json
│   ├── Dockerfile
│   └── ...
│
├── docs
│   ├── erd.png
│   └── screenshots
│       ├── login.png
│       ├── register.png
│       ├── dashboard.png
│       ├── tasks.png
│       ├── create-task.png
│       └── edit-task.png
│
├── .github
│   └── workflows
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

# 🗄️ Database Design

## Entity Relationship Diagram

![ERD](docs/erd.png)

---

# 🖼️ Application Screenshots

## Login

![Login](docs/screenshots/login.png)

---

## Register

![Register](docs/screenshots/register.png)

---

## Dashboard

![Dashboard](docs/screenshots/dashboard.png)

---

## Task List

![Tasks](docs/screenshots/tasks.png)

---

## Create Task

![Create Task](docs/screenshots/create-task.png)

---

## Edit Task

![Edit Task](docs/screenshots/edit-task.png)

---

# 🔐 Authentication Flow

Authentication is implemented using JWT.

Workflow:

1. User registers an account.
2. User logs in.
3. Backend generates a JWT token.
4. Frontend stores the token.
5. Token is sent with every protected request.
6. Spring Security validates the token before granting access.

---

# 📡 REST API

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |

---

## Tasks

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |

---

# 🧪 BDD Testing

The backend was developed following the BDD approach using **Cucumber**.

Feature files include scenarios for:

- User Authentication
- Task CRUD Operations

Location:

```
backend/src/test/resources/features
```

---

# 🐳 Docker

Docker support is included in this project.

Files provided:

- backend/Dockerfile
- frontend/Dockerfile
- docker-compose.yml

Build:

```bash
docker compose build
```

Run:

```bash
docker compose up
```



---

# ⚙️ Running the Project

## Backend

```bash
cd backend
./mvnw spring-boot:run
```

or

```bash
mvn spring-boot:run
```

Backend URL:

```
http://localhost:8080
```

---

## Frontend

```bash
cd frontend
npm install
npm start
```

Frontend URL:

```
http://localhost:4200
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
- Task Sorting
- User Profile Management

---

# 👨‍💻 Author

**Ahmed Elkhawaga**

Computer Engineering Student

Arab Academy for Science, Technology & Maritime Transport (AASTMT)

GitHub:
https://github.com/ahmedelkhawaga174

---

# 📄 License

This project was developed for educational purposes as part of the Software Internship at Orange Innovation.