# PANDA server layer

This folder contains the backend foundation for test-site.

## Current implementation

- `main.pd` initializes a SQLite database using PANDA's registered database functions.
- The `contact_messages` table is created idempotently.
- Database access uses PANDA's SQLite driver.

Run from the repository root:

```bash
panda run server/main.pd
```

## HTTP API status

The current PANDA runtime supports database access and outbound HTTP client functions, but it does not yet implement an incoming HTTP server, route handlers, request/response objects, middleware or sessions.

Consequently, this repository does not pretend that API endpoints are live. The next PANDA runtime milestone is an HTTP server API that can register routes, parse JSON request bodies, return JSON responses and safely serve static files. Once that runtime capability exists, route and controller modules can be added here.
