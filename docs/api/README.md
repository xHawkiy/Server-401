# API Documentation

## Postman

Import [`postman/Code-401_Backend.postman_collection.json`](../../postman/Code-401_Backend.postman_collection.json) into Postman.

`baseUrl` is set on the collection (`http://localhost:9000` by default). **When routes change, edit this file in the same PR/commit** — agents and contributors must not merge API code without updating the collection.

## Implemented endpoints

### Health

| Method | Path      | Description                              |
| ------ | --------- | ---------------------------------------- |
| `GET`  | `/health` | Liveness + PostgreSQL connectivity check |

**Success response (200 or 503):**

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "uptime": 123.456,
    "timestamp": "2026-06-15T12:00:00.000Z",
    "database": "connected"
  }
}
```

Returns **503** when PostgreSQL is unreachable; body shape is the same with `"database": "disconnected"`.

**Error response (4xx/5xx):**

```json
{
  "success": false,
  "message": "Error description"
}
```
