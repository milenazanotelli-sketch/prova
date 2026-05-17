# Task Manager — Software Factory UTFPR-DV Proficiency Exam

A small full-stack web application that demonstrates user authentication and task CRUD. Built for the Software Factory UTFPR-DV proficiency exam.

## Features

- Email / password registration and login with JWT
- Each user only sees, edits and deletes their own tasks
- Task fields: title (required), description (optional)
- Tasks listed in creation order
- Create, view, edit and delete tasks

## Tech stack

| Layer    | Choice                                                      |
| -------- | ----------------------------------------------------------- |
| Frontend | React 18 + TypeScript + Vite + React Router                 |
| Backend  | Node.js + TypeScript + Express + Sequelize                  |
| Database | SQLite (file-based, zero install)                           |
| Auth     | JWT (jsonwebtoken) + bcryptjs                               |
| Tests    | Jest + Supertest (HTTP integration tests for auth and tasks)|

## Project layout

```
task-manager-proficiency/
├── backend/         # Express API
│   ├── src/
│   │   ├── app.ts                # Express app wiring
│   │   ├── server.ts             # Entry point (sync schema + listen)
│   │   ├── config/               # database + env config
│   │   ├── controllers/          # HTTP handlers
│   │   ├── domain/entities/      # Pure domain types
│   │   ├── errors/               # Typed error classes
│   │   ├── interfaces/           # Repository / service contracts
│   │   ├── mappers/              # Domain <-> ORM conversion
│   │   ├── middlewares/          # auth + error handler
│   │   ├── migrations/           # Sequelize migrations (Users, Tasks)
│   │   ├── models/               # Sequelize models
│   │   ├── repositories/         # Data access
│   │   ├── routes/               # /api/auth + /api/tasks
│   │   ├── seeders/              # Demo user
│   │   ├── services/             # Auth + Task business logic
│   │   ├── tests/                # Jest + supertest suites
│   │   ├── usecases/             # Encapsulated task operations
│   │   ├── validators/           # Plain validators
│   │   └── utils/                # Logger
│   ├── package.json
│   └── tsconfig.json
└── frontend/        # React SPA
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   ├── components/           # Layout + ProtectedRoute
    │   ├── contexts/             # AuthContext
    │   ├── pages/                # Login / Register / Tasks
    │   ├── services/             # api + authService + taskService
    │   └── types/                # Shared types
    ├── package.json
    ├── tsconfig.json
    └── vite.config.ts
```

## Requirements

- Node.js 18 or later
- npm 9 or later

No database server is required — the backend uses SQLite stored at `backend/data/task_manager.sqlite`.

## Quick start (local)

Open two terminals.

### 1. Backend

```bash
cd backend
cp .env.example .env             # edit JWT_SECRET in real deployments
npm install
npm run dev                      # http://localhost:3001
```

On startup the server creates `data/task_manager.sqlite` (if missing) and syncs the schema.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                      # http://localhost:3000
```

The Vite dev server proxies `/api/*` to `http://localhost:3001`.

Open <http://localhost:3000>, register a user, sign in, and start adding tasks.

## Running tests

```bash
cd backend
npm test
```

Test suites:

- `src/tests/auth.test.ts` — register, login, duplicate email, wrong password, weak password
- `src/tests/tasks.test.ts` — auth guard, create, list (isolation between users), update, forbid foreign update, delete

Tests use an in-memory SQLite database (`NODE_ENV=test`), so they do not touch the dev SQLite file.

## API reference

All endpoints return JSON. Authenticated endpoints expect `Authorization: Bearer <token>`.

### Auth

| Method | Path                 | Body                          | Returns                           |
| ------ | -------------------- | ----------------------------- | --------------------------------- |
| POST   | `/api/auth/register` | `{ name, email, password }`   | `{ data: { token, user } }` (201) |
| POST   | `/api/auth/login`    | `{ email, password }`         | `{ data: { token, user } }` (200) |

### Tasks (Bearer token required)

| Method | Path             | Body                          | Returns                       |
| ------ | ---------------- | ----------------------------- | ----------------------------- |
| GET    | `/api/tasks`     | —                             | `{ data: Task[] }`            |
| POST   | `/api/tasks`     | `{ title, description? }`     | `{ data: Task }` (201)        |
| PUT    | `/api/tasks/:id` | `{ title?, description? }`    | `{ data: Task }`              |
| DELETE | `/api/tasks/:id` | —                             | `{ message: '...' }`          |

Task shape:

```json
{
  "id": 1,
  "userId": 1,
  "title": "Buy milk",
  "description": "Whole, 2 litres",
  "createdAt": "2026-05-16T12:34:56.789Z",
  "updatedAt": "2026-05-16T12:34:56.789Z"
}
```

## Environment variables (backend)

| Variable         | Default                                       | Notes                                                    |
| ---------------- | --------------------------------------------- | -------------------------------------------------------- |
| `PORT`           | `3001`                                        | API port                                                 |
| `NODE_ENV`       | `development`                                 | `test` switches Sequelize to in-memory SQLite            |
| `JWT_SECRET`     | `dev-secret-change-in-production`             | **Set this in any non-dev environment**                  |
| `JWT_EXPIRES_IN` | `7d`                                          | Any value accepted by `jsonwebtoken`                     |
| `CORS_ORIGIN`    | `http://localhost:3000`                       | Allowed origin for the SPA                               |
| `DB_STORAGE`     | `backend/data/task_manager.sqlite`            | Override SQLite file path                                |

## Project management

Tasks were tracked on a JIRA Kanban board across two 6-hour sprints. See [`SPRINTS.md`](./SPRINTS.md) for the breakdown.

## License

This repository is delivered as the proficiency-exam artefact for Software Factory UTFPR-DV. Reuse for educational purposes is permitted.
