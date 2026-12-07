# test-site — PANDA web demonstration

A website project demonstrating PANDA as the application entry point, with external HTML, CSS and React JavaScript files. The backend is written in PANDA and serves the frontend and JSON API from one HTTP server.

## Stack

- PANDA: HTTP server, API routes, JSON parsing/serialization and file operations
- JSON files: user and session persistence
- OpenSSL (PANDA build dependency): PBKDF2-HMAC-SHA256 password hashing and cryptographically secure session tokens
- HTML, CSS and React 18: frontend

## Structure

```
main.pd
public/
  index.html
  css/style.css
  js/app.js
server/
  main.pd
  README.md
  data/                 # created automatically at runtime
    users.json
    sessions.json
```

## Run the full website and API

Build PANDA with OpenSSL support enabled, then run from the test-site repository root:

```bash
panda run server/main.pd
```

Open http://127.0.0.1:8081/.

The PANDA HTTP server serves files from `public/` and handles API routes on the same origin. This avoids cross-origin cookie configuration during local development.

## Authentication endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/register` | Create account and sign in |
| POST | `/api/login` | Verify credentials and create session |
| GET | `/api/profile` | Return the current user's public profile |
| POST | `/api/logout` | Revoke the current session |

Registration and login accept JSON request bodies. Registration requires `name`, `email` and `password`; passwords must contain at least 8 characters.

## JSON storage

- `server/data/users.json` stores account records keyed by email. Passwords are stored as PBKDF2-HMAC-SHA256 hashes, never as plain text.
- `server/data/sessions.json` stores random session tokens mapped to account email and a server-side expiry timestamp.
- Both files and the data directory are created automatically on first startup.
- Do not commit real user data. Keep `server/data/` out of version control and back it up securely if needed.

## Security and deployment notes

- Build PANDA with OpenSSL available. The `passwordHash`, `passwordVerify` and `randomToken` built-ins require an OpenSSL-enabled PANDA binary.
- Local development uses an HttpOnly, SameSite=Lax cookie without the Secure flag. Before serving over HTTPS in production, set the Secure flag on the session cookie in `server/main.pd`.
- This JSON-file backend is intended for a small demonstration. For production multi-instance hosting, use a transactional database or storage layer with locking, add login rate limiting and CSRF protections, and enforce HTTPS.
- Never expose `server/data/` through the public static directory.

## Existing PANDA document demo

`main.pd` remains the separate DocHtml demonstration entry point on port 8080. For the integrated website with authentication, run `server/main.pd` as described above.
