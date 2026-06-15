# Agent Handbook — Code-401 Backend

## Stack

- **Runtime:** Node.js (ESM, `"type": "module"`)
- **Framework:** Fastify (not Express)
- **Language:** TypeScript (`NodeNext` module resolution)
- **Database:** PostgreSQL via Prisma
- **Default port:** 9000

## Environment

- Local config: `.env.development` (gitignored)
- Template: `.env.development.example`
- Load env via `src/shared/utils/loadEnv.ts` at process entry
- Prisma CLI reads `.env.development` through `prisma.config.ts`

## Project structure

```
src/
├── server.ts              # Boot: env → Prisma → Fastify → listen
├── app.ts                 # Fastify factory, plugins, error handler
├── middlewares/           # Fastify plugins + preHandler hooks
├── modules/<domain>/      # routes, services, controllers per domain
└── shared/
    ├── config/            # prisma, redis, s3 clients
    ├── utils/             # AppError, apiResponse, env, logger
    ├── services/          # External API clients
    ├── notification/
    └── templates/         # Email HTML/text
```

## Adding a module

1. Create `src/modules/<name>/` with `<name>.routes.ts` and `<name>.service.ts`
2. Export a `FastifyPluginAsync` from routes
3. Register in `src/app.ts`: `app.register(nameRoutes, { prefix: '/api/<name>' })`
4. Document endpoints in `docs/api/README.md`
5. Add requests to `postman/Code-401_Backend.postman_collection.json`

## Postman (required)

**Any API change must include a Postman update in the same commit.** No exceptions — treat it like lint/typecheck.

| Trigger                      | Update                                                                 |
| ---------------------------- | ---------------------------------------------------------------------- |
| New/changed/deleted route    | Matching request in `postman/Code-401_Backend.postman_collection.json` |
| New route prefix in `app.ts` | New folder + correct `{{baseUrl}}/...` paths                           |
| Auth or body shape change    | Headers, `auth`, and sample `body` on affected requests                |
| New path/query params        | Request URL and collection `variable` entries if reused                |

Also update `docs/api/README.md`. Match the simple style already in the collection (string URLs, module folders, `baseUrl` variable).

## Fastify conventions

- Use `fastify.register()` for plugins and route modules
- No `asyncHandler` needed — Fastify handles async rejections
- Use `AppError` for operational errors; global handler in `app.ts`
- Use `successResponse()` / `errorResponse()` for consistent JSON shape

## Prisma workflow

```bash
npm run db:generate   # after schema changes
npm run db:push       # quick local sync
npm run db:migrate    # production-style migrations
```

Client output: `src/generated/prisma/`

## Graphify

After code changes, run `graphify update .` to refresh the knowledge graph.
