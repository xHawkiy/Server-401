# Code-401 Backend

Node.js API built with **Fastify**, **TypeScript**, and **Prisma** (PostgreSQL).

## Prerequisites

- Node.js 20+
- PostgreSQL (local or hosted)

## Setup

```bash
cp .env.development.example .env.development
# Edit DATABASE_URL in .env.development

npm install
npm run db:generate
npm run db:push
npm run dev
```

Server runs on **port 9000** by default.

## Health check

```bash
curl http://localhost:9000/health
```

Example response (DB connected):

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "uptime": 12.3,
    "timestamp": "2026-06-15T12:00:00.000Z",
    "database": "connected"
  }
}
```

Returns **503** when the process is up but PostgreSQL is unreachable.

## Postman

Import [`postman/Code-401_Backend.postman_collection.json`](postman/Code-401_Backend.postman_collection.json) into Postman. `baseUrl` defaults to `http://localhost:9000`.

**Keep in sync:** any API route change must update the Postman collection in the same commit (see [`AGENTS.md`](AGENTS.md)).

## Scripts

| Script                | Description                      |
| --------------------- | -------------------------------- |
| `npm run dev`         | Start dev server with hot reload |
| `npm run build`       | Compile TypeScript to `dist/`    |
| `npm start`           | Run compiled production build    |
| `npm run typecheck`   | Type-check without emitting      |
| `npm run db:generate` | Generate Prisma client           |
| `npm run db:push`     | Push schema to database          |
| `npm run db:migrate`  | Create and run migrations        |

## Project layout

```
src/
├── server.ts          # Entry point
├── app.ts             # Fastify app factory
├── middlewares/       # Auth, validation hooks (future)
├── modules/           # Domain modules (health implemented)
└── shared/
    ├── config/        # Prisma, Redis, S3 (future)
    └── utils/         # AppError, apiResponse, env, logger
```

API documentation lives in [`docs/api/`](docs/api/).

Agent conventions: see [`AGENTS.md`](AGENTS.md).
