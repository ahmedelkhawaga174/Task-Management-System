# Task Management REST API

A secure Task Management REST API built with **Spring Boot** that allows users to register, authenticate using JWT, and manage their own personal tasks.

This project was developed as part of the Software Internship Mini Project.

---

# Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption using BCrypt
- Protected API Endpoints

## Task Management

- Create Task
- Get All User Tasks
- Get Task by ID
- Update Task
- Delete Task

## Task Properties

- Title
- Description
- Status (TODO, IN_PROGRESS, DONE)
- Priority (LOW, MEDIUM, HIGH)
- Due Date

## Filtering

- Filter tasks by Status
- Filter tasks by Priority
- Filter tasks by both Status and Priority

## Security

- Each user can only access their own tasks.
- All task endpoints are protected using JWT authentication.

---

# Technologies Used

## Backend

- Java 24
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- PostgreSQL
- Maven

## Authentication

- JWT (JSON Web Token)

## Validation

- Jakarta Validation

---

# Project Architecture

The project follows a layered architecture:

```
Controller
      ↓
TaskManagementService
      ↓
TaskService
      ↓
Repository
      ↓
PostgreSQL
```

### Layers

### Controller

Handles HTTP requests and responses.

### TaskManagementService

Contains the business logic.

### TaskService

Handles database operations.

### Repository

Communicates with PostgreSQL using Spring Data JPA.

---

# Project Structure

```
src
└── main
    └── java
        ├── config
        ├── controller
        ├── dto
        │   ├── request
        │   └── response
        ├── entity
        ├── enums
        ├── exception
        ├── mapper
        ├── repository
        ├── security
        ├── service
        │   └── impl
        └── util
```

---

# Database Design

## Entities

### User

- id
- username
- email
- password
- role

### Task

- id
- title
- description
- status
- priority
- dueDate
- createdAt
- updatedAt
- user

Relationship:

```
One User
    |
    | 1
    |
    | *
Many Tasks
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

---

## Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create Task |
| GET | /api/tasks | Get All Tasks |
| GET | /api/tasks/{id} | Get Task By ID |
| PUT | /api/tasks/{id} | Update Task |
| DELETE | /api/tasks/{id} | Delete Task |

---

## Filtering

| Endpoint |
|----------|
| GET /api/tasks?status=TODO |
| GET /api/tasks?priority=HIGH |
| GET /api/tasks?status=TODO&priority=HIGH |

---

# Authentication

After logging in, the server returns a JWT token.

Include the token in every protected request.

```
Authorization: Bearer <your_token>
```

---

# Design Patterns Used

### Repository Pattern

Used through Spring Data JPA repositories to abstract database access.

### Service Layer Pattern

Separates business logic from controllers.

### Data Transfer Object (DTO)

Used to separate API requests and responses from database entities.

### Dependency Injection

Implemented using Spring's IoC container and constructor injection.

---

# Validation

Request validation is implemented using Jakarta Validation annotations.

---

# Exception Handling

Global exception handling is implemented to provide meaningful error responses for:

- Resource Not Found
- Validation Errors
- Authentication Errors

---

# Running the Project

## Clone the repository

```bash
git clone <repository-url>
```

## Configure PostgreSQL

Create a PostgreSQL database.

Update `application.yml` with your database credentials.

## Build the project

```bash
mvn clean install
```

## Run

```bash
mvn spring-boot:run
```

The API will be available at:

```
http://localhost:8080
```

---

# Future Improvements

- Swagger / OpenAPI Documentation
- Pagination
- Sorting
- Search by Title
- Unit Testing
- Docker Support
- CI/CD Pipeline
- Angular Frontend

---

# Author

Developed by **Ahmed Tarek Fath Abdellah**