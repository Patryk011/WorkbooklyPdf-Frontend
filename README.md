# Workbookly frontend

Web app that turns PDF workbooks into interactive exercises.

React 19, TypeScript, Vite, TanStack Router and Query, Zod, pdf.js, CSS Modules with SCSS.

## Development

```bash
pnpm install
pnpm dev
```

The dev server runs on http://localhost:5173 and proxies `/api` to the backend on port 8080. Set `API_URL` to use
another address.

`pnpm mock` starts an in-memory API on port 8080 for work without the backend. Accounts: `admin` (with 2FA), `ania`,
`tomek` (locked) and `new-admin` (2FA setup), all with the password `mock-password` and the code `123456`.

`demo/everyday-english` holds a sample book with our own exercises. `node scripts/demo-book/build.mjs` rebuilds it from
`scripts/demo-book/content.mjs` (needs ffmpeg with flite; `CHROMIUM_PATH` picks another Chromium than Playwright's).

| Command          | What it does                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| `pnpm api:pull`  | Downloads `api/openapi.json` from the Swagger document of the running backend, then runs `api:gen` |
| `pnpm api:gen`   | Generates the types, API client and Zod schemas from `api/openapi.json` with openapi-ts            |
| `pnpm lint`      | Lints and sorts the code                                                                           |
| `pnpm check:all` | Format, lint, types, unit tests and build                                                          |
| `pnpm test:e2e`  | Builds the app and runs Playwright against it and the mock API                                     |
