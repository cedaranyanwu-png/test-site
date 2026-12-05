# test-site — PANDA web demonstration

A website project demonstrating PANDA as the application entry point, with external HTML, CSS and React JavaScript files.

## Stack

- PANDA: document loading and local serving
- HTML: page structure
- CSS: responsive design
- React 18: frontend mounting
- PANDA SQLite functions: backend data-layer foundation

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
```

## Run the website

From the project root:

```bash
panda run main.pd
```

Open http://127.0.0.1:8080/.

PANDA imports the external HTML, CSS and JavaScript files. React and ReactDOM are loaded from the unpkg CDN, so the browser needs internet access.

## Initialize the backend database

From the project root:

```bash
panda run server/main.pd
```

This creates `server/test-site.db` and the `contact_messages` table when SQLite support is enabled in your PANDA build.

## Current backend limitation

PANDA currently provides SQLite database functions and outbound HTTP clients, but its incoming HTTP server and route-handler API are not implemented yet. The server directory therefore contains a working database initialization example and documents the HTTP server work still required. No fake API endpoint is advertised.
