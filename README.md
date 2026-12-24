# Audit Tracker API

A backend application built with ASP.NET Core for managing organizational audits, assigning tasks to team members, tracking progress, and maintaining an activity history through audit logs.

## Overview

Audit Tracker API provides an organization-based system where administrators can manage team members, assign audit tasks, and monitor task progress. Members can access their assigned tasks, update their status, and communicate through comments.

The application uses JWT authentication and role-based authorization to manage access.

## Features

- User registration and login
- JWT-based authentication
- Role-based access control (Admin and Member)
- Organization and member management
- Audit task creation and assignment
- Task status tracking
- Task comments
- Automatic audit logging
- Task filtering and pagination

*Features are being implemented progressively.*

## Tech Stack

- **Backend:** C#, ASP.NET Core Web API
- **ORM:** Entity Framework Core
- **Database:** SQLite
- **Authentication:** JWT
- **Password Security:** ASP.NET Core PasswordHasher
- **API Documentation:** Swagger

## Database Entities

| Entity | Responsibility |
|---|---|
| Organization | Stores organization information |
| User | Stores users, credentials, and roles |
| AuditTask | Stores audit tasks and assignments |
| Comment | Stores task-related comments |
| AuditLog | Records activity and changes |

## Authentication

The application uses JWT tokens for authentication.

Two roles are supported:

- **Admin:** Manages organization members and audit tasks.
- **Member:** Accesses assigned tasks, updates progress, and adds comments.

Passwords are stored as hashes rather than plain text.

## Project Structure

```text
AuditTracker/
├── Controllers/
├── DTOs/
├── Entities/
├── Interfaces/
├── Middleware/
├── Migrations/
├── Models/
├── Services/
├── Properties/
├── Program.cs
├── DbContext.cs
├── appsettings.json
└── AuditTracker.csproj
```

## Getting Started

### Prerequisites

- .NET SDK
- Git

### Installation

Clone the repository:

```bash
git clone github.com/Syed-Harrum-10/AuditTracker
cd AuditTracker
```

Restore dependencies:

```bash
dotnet restore
```

Apply database migrations:

```bash
dotnet ef database update
```

Run the application:

```bash
dotnet run
```

## Configuration

Configure the database connection and JWT settings in your application configuration.

Do not commit production secrets or JWT signing keys to source control.

## Development Status

This project is currently under development. Additional services, API endpoints, testing, and deployment configuration are being implemented.

## Author

Harrum

Full Stack Engineer | C# · ASP.NET Core · React · Node.js
