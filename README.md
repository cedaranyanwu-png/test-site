# test-site — PANDA web demonstration

A website project demonstrating PANDA with external HTML, CSS and React JavaScript files. The frontend and JSON authentication API run through **one PANDA DocHtml HTTP server**.

## Stack

- PANDA: one HTTP server, DocHtml frontend, API routes, JSON parsing/serialization and file operations
- JSON files: user and session persistence
- OpenSSL (PANDA build dependency): PBKDF2-HMAC-SHA256 password hashing and cryptographically secure session tokens
- HTML, CSS and React 18: frontend

## Structure

```
main.pd                 # Single application entry point: frontend + backend
public/
  index.html
  css/style.css
  js/app.js
server/
  README.md
  data/                 # created automatically at runtime
    users.json
    sessions.json
```

## Run the application

Build PANDA with OpenSSL support enabled. From the test-site repository root, run:

```bash
panda run main.pd
```

Then open **http://127.0.0.1:8080/**.

**There is only one server.** The root `main.pd` registers the API routes first, then the `DocHtml` block starts the shared HTTP server on port 8080. Do not start a separate backend file or run `httpListen` for this application.

## Authentication endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/register` | Create account and sign in |
| POST | `/api/login` | Verify credentials and create session |
| GET | `/api/profile` | Return the current user's public profile |
| POST | `/api/logout` | Revoke the current session |

Registration and login accept JSON request bodies. Registration requires `name`, `email` and `password`; passwords must contain at least 8 characters. The frontend calls relative API paths, so browser requests use the same origin and port as the website.

## JSON storage

- `server/data/users.json` stores account records keyed by email. Passwords are stored as PBKDF2-HMAC-SHA256 hashes, never as plain text.
- `server/data/sessions.json` stores random session tokens mapped to account email and a server-side expiry timestamp.
- Both files and the data directory are created automatically on first startup.
- Do not commit real user data. Keep `server/data/` out of version control and back it up securely if needed.

## Security and deployment notes

- Build PANDA with OpenSSL available. The `passwordHash`, `passwordVerify` and `randomToken` built-ins require an OpenSSL-enabled PANDA binary.
- Local development uses an HttpOnly, SameSite=Lax cookie without the Secure flag. Before serving over HTTPS in production, set the Secure flag on the session cookie in `main.pd`.
- This JSON-file backend is intended for a small demonstration. For production multi-instance hosting, use a transactional database or storage layer with locking, add login rate limiting and CSRF protections, and enforce HTTPS.
- The private `server/data/` directory is outside the public static import set and must remain private.
