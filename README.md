# Audit Tracker API

An organization-scoped audit task API built with ASP.NET Core 10, Entity Framework Core, and SQLite. Administrators manage members and tasks; members see assigned tasks, update their status, and comment. Passwords are hashed and API access uses JWT bearer tokens.

## Requirements

- .NET 10 SDK for local development
- Docker for container deployment

## Run locally

```bash
cd BACKEND
export Jwt__Key="$(openssl rand -base64 48)"
dotnet restore
dotnet run
```

The signing key must be at least 32 bytes. Keep it in an environment variable or secret store; do not commit it. The application applies EF Core migrations on startup and creates `connect.db` in the backend working directory. Swagger UI is enabled in the Development environment.

## Run with Docker

Build the image from the repository root:

```bash
docker build -t audittracker:local ./BACKEND
```

Run with a named volume so SQLite data survives container replacement:

```bash
export JWT_KEY="$(openssl rand -base64 48)"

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
