# Sprint plan — Software Factory UTFPR-DV Proficiency Exam

Two 6-hour sprints (12 hours total) tracked on JIRA as a Kanban board with the columns `Backlog → To Do → In Progress → Review → Done`.

The user story above each sprint summarises the business value; the tickets below it are the executable units that move across the board.

---

## Sprint 1 — Foundations and API (6 h)

> *"As a user, I want to register an account and securely access an API so I can manage my own tasks."*

| # | Ticket                                              | Estimate | Acceptance criteria                                                                                                                                |
| - | --------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | **Project planning** — scope, requirements, stack   | 0.5 h    | This document and `README.md` exist and describe scope, stack and sprint plan.                                                                     |
| 2 | **Repository and dev environment setup**            | 0.5 h    | Backend (`npm run dev`) and frontend (`npm run dev`) both start on a clean clone. `.env.example` is committed; `.env` is git-ignored.              |
| 3 | **Database design and migrations**                  | 1 h      | Sequelize migrations create `Users` and `Tasks` tables with the required columns and the `user_id` index. App boots on a clean SQLite file.       |
| 4 | **Authentication** — register and login endpoints   | 1.5 h    | `POST /api/auth/register` and `/login` return a JWT. Passwords are hashed with bcrypt. Duplicate email returns 409. Invalid password returns 401.  |
| 5 | **Auth middleware**                                 | 0.5 h    | Routes under `/api/tasks` require `Authorization: Bearer <token>`. Missing or invalid token returns 401.                                           |
| 6 | **Task CRUD endpoints**                             | 1.5 h    | `GET /api/tasks` lists only the caller's tasks, ordered by `created_at` ASC. `POST`, `PUT`, `DELETE` enforce ownership.                            |
| 7 | **Backend integration tests** (auth + tasks)        | 0.5 h    | `npm test` runs `auth.test.ts` and `tasks.test.ts` in-memory and they pass.                                                                        |

**Definition of Done for Sprint 1:** every endpoint required by the spec is reachable via curl, ownership is enforced, and the JIRA card "Backend ready" moves to Done.

---

## Sprint 2 — Frontend, polish, deploy (6 h)

> *"As a user, I want a simple, responsive web UI to register, sign in and manage my tasks."*

| #  | Ticket                                                  | Estimate | Acceptance criteria                                                                                                                                |
| -- | ------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8  | **Vite + React scaffolding**                            | 0.5 h    | `npm run dev` serves the SPA on :3000 with `/api` proxied to the backend.                                                                          |
| 9  | **Auth context and protected routes**                   | 1 h      | Token and user are persisted in `localStorage`. Unauthenticated visits to `/tasks` redirect to `/login`. 401 responses clear state and re-prompt. |
| 10 | **Login / Register screens**                            | 1 h      | Both forms post to the API, surface backend errors, and on success route to `/tasks`.                                                              |
| 11 | **Tasks page** — list, create, edit, delete             | 1.5 h    | Users can add a task (title required, description optional), edit inline, and delete with confirmation. List refreshes after each mutation.       |
| 12 | **Functional testing pass**                             | 0.5 h    | Manual smoke test of: register → login → create three tasks → edit one → delete one → log out → log in as a second user and confirm isolation.    |
| 13 | **Documentation finalisation**                          | 0.5 h    | `README.md` includes setup steps, API reference, env vars; `SPRINTS.md` reflects the actual execution.                                             |
| 14 | **Build verification and deployment notes**             | 1 h      | `npm run build` succeeds in both packages. Deployment options are documented (`npm start` for backend, static host or `npm run preview` for SPA). |

**Definition of Done for Sprint 2:** the application is reachable end-to-end on `localhost`, all tickets are in the JIRA Done column, and the repository has a tagged release commit.

---

## Kanban board layout

```
+-----------+    +--------+    +-------------+    +--------+    +------+
| Backlog   | -> | To Do  | -> | In Progress | -> | Review | -> | Done |
+-----------+    +--------+    +-------------+    +--------+    +------+
```

- WIP limit on **In Progress**: 2 cards.
- Cards carry a `Sprint 1` or `Sprint 2` label and an estimate.
- Subtasks (e.g. "write controller", "write tests", "wire route") live as JIRA checklist items inside each ticket.

## Estimates vs. actual

The table below is filled in during the retrospective at the end of each sprint to compare planned vs. real effort.

| Ticket | Planned | Actual | Notes |
| ------ | ------- | ------ | ----- |
| 1 — Project planning              |       |       |       |
| 2 — Dev environment               |       |       |       |
| 3 — Database design               |       |       |       |
| 4 — Auth endpoints                |       |       |       |
| 5 — Auth middleware               |       |       |       |
| 6 — Task CRUD endpoints           |       |       |       |
| 7 — Backend tests                 |       |       |       |
| 8 — SPA scaffold                  |       |       |       |
| 9 — Auth context / routes         |       |       |       |
| 10 — Login + Register             |       |       |       |
| 11 — Tasks page CRUD              |       |       |       |
| 12 — Functional test pass         |       |       |       |
| 13 — Documentation                |       |       |       |
| 14 — Build + deploy notes         |       |       |       |
