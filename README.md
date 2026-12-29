# AuditTracker API

<<<<<<< HEAD
An organization-scoped audit task API built with ASP.NET Core 10, Entity Framework Core, and SQLite. Administrators manage members and tasks; members see assigned tasks, update their status, and comment. Passwords are hashed and API access uses JWT bearer tokens.

## Requirements

- .NET 10 SDK for local development
- Docker for container deployment

## Run locally
=======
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
>>>>>>> 6fd3f081e2ba82f1adb9d1a643ff850948b716d9

```bash
cd BACKEND
export Jwt__Key="$(openssl rand -base64 48)"
dotnet restore
<<<<<<< HEAD
dotnet run
```

The signing key must be at least 32 bytes. Keep it in an environment variable or secret store; do not commit it. The application applies EF Core migrations on startup and creates `connect.db` in the backend working directory. Swagger UI is enabled in the Development environment.

## Run with Docker

Build the image from the repository root:

```bash
docker build -t audittracker:local ./BACKEND
```

Run with a named volume so SQLite data survives container replacement:
=======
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
>>>>>>> 6fd3f081e2ba82f1adb9d1a643ff850948b716d9

```bash
export JWT_KEY="$(openssl rand -base64 48)"

<<<<<<< HEAD
docker run --rm \
  -p 8080:8080 \
  -e Jwt__Key="$JWT_KEY" \
  -v audittracker-data:/data \
  audittracker:local
```

The API listens on `http://localhost:8080`. Database migrations run when the container starts. Keep the same signing key between deployments if existing tokens need to remain valid.

## Authentication

Send the login token on protected routes:

```http
Authorization: Bearer <token>
```

Registration creates an organization and its first Admin. Admin-only operations are member creation, task creation, and audit-log access. Members can view and update only tasks assigned to them; all task and comment access is organization-scoped.

## API endpoints

| Method | Route | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create an organization and its Admin |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/api/users` | Admin | List organization members |
| `POST` | `/api/users` | Admin | Create an organization member |
| `GET` | `/api/tasks` | Admin, Member | List tasks; members see assigned tasks |
| `POST` | `/api/tasks` | Admin | Create and assign a task |
| `PATCH` | `/api/tasks/{taskId}/status` | Admin, assigned Member | Update task status |
| `GET` | `/api/tasks/{taskId}/comments` | Admin, assigned Member | List task comments |
| `POST` | `/api/tasks/{taskId}/comments` | Admin, assigned Member | Add a comment |
| `GET` | `/api/auditlogs` | Admin | List organization audit events |

Task listing accepts `status`, `page` (default `1`), and `pageSize` (default `10`, maximum `100`). Task creation requires `title`, `description`, `dueDate` (ISO 8601), and `assignedUserId`. Status updates accept one of `Pending`, `Open`, `In Progress`, or `Completed` as a JSON string, for example `"Completed"`. Comment creation accepts `{ "content": "..." }`.

Invalid request bodies return `400`; missing resources return `404`; invalid login returns `401`; forbidden access returns `403`; duplicate-email conflicts return `409`. Unexpected failures return a generic `500` Problem Details response and are logged server-side.

## Project layout

The ASP.NET Core application, migrations, Dockerfile, and backend configuration are in [`BACKEND/`](BACKEND/). The root README is the canonical setup and API reference.
=======
**Harrum**

GitHub: [Syed-Harrum-10](https://github.com/Syed-Harrum-10)
>>>>>>> 6fd3f081e2ba82f1adb9d1a643ff850948b716d9
