# Test-site server data

The backend handlers now live in the root `main.pd` file alongside the `DocHtml` frontend declaration. PANDA registers the API routes and then starts one shared HTTP server on port 8080.

There is no separate `server/main.pd` process to launch.

## Runtime data

The root application creates these files automatically:

- `server/data/users.json` — account records with PBKDF2-HMAC-SHA256 password hashes.
- `server/data/sessions.json` — random session tokens with server-side expiry timestamps.

Run the complete application from the repository root:

```bash
panda run main.pd
```

Open http://127.0.0.1:8080/. The frontend and all API endpoints share this origin.

The JSON storage is suitable for a small demonstration, not concurrent multi-instance production traffic. Use a transactional database, rate limiting, CSRF protections, HTTPS, and Secure cookies before production deployment.
