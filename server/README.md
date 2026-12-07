# PANDA authentication server

This directory contains the PANDA backend for the test-site registration and login flow.

## Run

From the repository root:

```bash
panda run server/main.pd
```

The integrated server listens on `127.0.0.1:8080` and serves the frontend from `public/`. The API and frontend share one origin.

**Do not start the root `main.pd` for this demo.** It is the older DocHtml-only example and does not register the authentication routes.

## Routes

- `GET /api/health`
- `POST /api/register`
- `POST /api/login`
- `GET /api/profile`
- `POST /api/logout`

## Storage

The server creates `server/data/users.json` and `server/data/sessions.json` on first startup.

Passwords are hashed with PANDA's `passwordHash` built-in (PBKDF2-HMAC-SHA256, per-user random salt). Sessions use cryptographically secure random tokens and expire after 24 hours. Session cookies are HttpOnly and SameSite=Lax.

The PANDA binary must be built with OpenSSL support for password hashing and secure token generation. The session cookie's Secure flag is disabled for local HTTP development; enable it in `server/main.pd` when deploying behind HTTPS.

This JSON-file implementation is a demonstration backend, not a substitute for a transactional database under concurrent multi-process production traffic. Add rate limiting, CSRF protections and HTTPS before production use.
