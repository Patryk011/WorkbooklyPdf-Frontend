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

| Command          | What it does                                                     |
| ---------------- | ---------------------------------------------------------------- |
| `pnpm api:gen`   | Generates the API client and Zod schemas from `api/openapi.yaml` |
| `pnpm lint`      | Lints and sorts the code                                         |
| `pnpm check:all` | Format, lint, types, unit tests and build                        |
