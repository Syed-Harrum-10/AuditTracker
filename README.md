# AuditTracker API

A multi-tenant audit management REST API built with **ASP.NET Core 10**, designed to help organizations manage audit tasks, assign responsibilities, track progress, and maintain an activity history.

## Features

- **Authentication:** User registration and login with JWT authentication.
- **Role-based authorization:** Admin and Member roles.
- **Organization management:** Organization registration and member management.
- **Task management:** Create, assign, retrieve, filter, and paginate audit tasks.
- **Task tracking:** Update task statuses.
- **Comments:** Add and retrieve task comments.
- **Audit logging:** Track organization registration, member creation, task creation, status updates, and comments.
- **Organization isolation:** Scope data access to the authenticated user's organization.
- **Password security:** Password hashing.
- **Docker:** Containerized application support.

## Tech Stack

- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- JWT Authentication
- ASP.NET Core Identity PasswordHasher
- Docker

## Project Structure

```text
AuditTracker/
├── Controllers/
├── DTOs/
├── Entities/
├── Interfaces/
├── Services/
├── Migrations/
├── Middleware/
├── Program.cs
├── appsettings.json
├── AuditTracker.csproj
├── Dockerfile
└── .dockerignore
```

## Getting Started

### Prerequisites

- .NET 10 SDK
- Git
- Docker (optional)

### Clone the repository

```bash
git clone https://github.com/Syed-Harrum-10/AuditTracker.git
cd AuditTracker
```

### Restore dependencies

```bash
dotnet restore
```

### Configure the database

Configure your SQLite connection string in `appsettings.json`.

Configure your JWT settings, including a secure signing key.

### Apply database migrations

```bash
dotnet ef database update
```

### Run the application

```bash
dotnet run
```

The API will be available at the local address displayed by the application.

## Docker

Build the Docker image:

```bash
docker build -t audittracker .
```

Run the container:

```bash
docker run -p 8080:8080 audittracker
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/Auth/register` | Register organization and Admin |
| POST | `/api/Auth/login` | Authenticate user |
| POST | `/api/users` | Create organization member |
| GET | `/api/users` | Retrieve organization members |
| POST | `/api/tasks` | Create audit task |
| GET | `/api/tasks` | Retrieve tasks |
| PATCH | `/api/tasks/{taskId}/status` | Update task status |
| POST | `/api/tasks/{taskId}/comments` | Add comment |
| GET | `/api/tasks/{taskId}/comments` | Retrieve comments |
| GET | `/api/auditlogs` | Retrieve organization audit logs |

## Authentication

The API uses JWT Bearer authentication.

Users receive a JWT after successful registration or login. Protected endpoints require a valid token.

Authorization is based on user roles and organization membership.

## Audit Logging

The system records important activities, including:

- Organization registration
- Member creation
- Task creation
- Task status updates
- Comment creation

Each audit record stores the action, affected entity, entity ID, user ID, and timestamp.

## Author

**Harrum**

GitHub: [Syed-Harrum-10](https://github.com/Syed-Harrum-10)
