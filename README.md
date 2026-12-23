# Workbookly

Workbookly turns PDF workbooks into interactive exercises. Upload a PDF and, instead of printing it, fill it in right on
the page: type into the gaps, choose the options, play the recordings and check your answers.

## Why I built it

I learn English from workbooks in PDF and did not want to print every page just to fill it in. I built Workbookly for
myself, and private use is still its main purpose: my own books and answers stay on my computer and are not part of this
repository.

The demo is open to everyone, to show what the app looks like. It needs no account, runs entirely in your browser and
comes with a sample book. The interface is in Polish.

**[Try the live demo](https://patryk011.github.io/WorkbooklyPdf-Frontend/)** · [See the design in Figma](https://www.figma.com/design/hqst7rzz4DxzTFivtycBeF/%C4%86wiczenia-z-PDF?node-id=0-1)

![A checked exercise on a PDF page](docs/exercise.png)

## Features

- **Answers on the page.** Gaps, multiple choice, matching and open answers sit exactly where the PDF has them.
- **Instant checking.** Every exercise gets a score, the correct answers and an explanation of the mistakes.
- **Audio and video.** Recordings play next to the exercise that needs them.
- **Automatic saving.** You come back to the page where you stopped, and answers can be exported to a file and restored.
- **Field editor.** Draw, move and correct the fields of your own books. Every save creates a new version.
- **Accounts.** Login with two-factor authentication, and an admin panel for users.

## Demo

The demo is a development preview, not a production service. It runs entirely in your browser: there is no login and no
server, and the books and answers you add stay on your device.

One book is already there. To see how adding a book works:

1. Download the [sample book](https://patryk011.github.io/WorkbooklyPdf-Frontend/demo/travel-english.zip) and unzip it.
   The same files are in [`demo/travel-english`](demo/travel-english).
2. Click **Dodaj książkę** (Add a book) and select all the files from the folder.
3. Click **Dodaj książkę** in the dialog, then open the book with **Zacznij** (Start).

![The list of books in the demo](docs/books.png)

## What a book consists of

| File                | What it is for                                                          |
| ------------------- | ----------------------------------------------------------------------- |
| `config.json`       | The units, exercises, field positions, correct answers and explanations |
| `unit-01.pdf`, …    | One PDF for each unit                                                   |
| `*.mp3`, `*.mp4`, … | Optional recordings, linked to the exercises in `config.json`           |

Field positions are fractions of the page, from 0 to 1, so they fit at any zoom:

```json
{
  "id": "u1-p4-ex1-q1",
  "type": "text",
  "box": { "x": 0.17, "y": 0.15, "w": 0.14, "h": 0.02 },
  "answers": ["flew"],
  "explanation": "Fly is irregular: fly, flew, flown."
}
```

See [`demo/travel-english/config.json`](demo/travel-english/config.json) for a complete example. Upload only materials
that you have the right to use.

## Development

React 19, TypeScript, Vite, TanStack Router and Query, Zod, pdf.js, axios, CSS Modules with SCSS. The API is a separate project:
[WorkbooklyPdf-Backend](https://github.com/Patryk011/WorkbooklyPdf-Backend).

You need Node.js 24 and pnpm.

```bash
pnpm install
pnpm mock # in one terminal
pnpm dev  # in another one
```

The app runs on http://localhost:5173 and proxies `/api` to port 8080. `pnpm mock` starts an in-memory API there, so you
do not need the backend. Set `API_URL` to use another address.

Accounts of the mock API: `admin` (with 2FA), `ania`, `tomek` (locked) and `new-admin` (2FA setup), all with the password
`mock-password` and the code `123456`.

| Command           | What it does                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------- |
| `pnpm check:all`  | Format, lint, types, unit tests and build                                                                |
| `pnpm test:e2e`   | Builds the app and runs Playwright against it and the mock API                                           |
| `pnpm lint`       | Lints and sorts the code                                                                                 |
| `pnpm schema`     | Generates `src/api/schema.d.ts` from the Swagger document of the running backend with openapi-typescript |
| `pnpm demo:build` | Builds the demo site into `dist-demo` (needs `zip`)                                                      |
| `pnpm demo:test`  | Tests the demo site; build it with `--base /demo-site/` first                                            |

### Demo site

GitHub Actions publishes the demo to GitHub Pages after every push to `main` ([`demo.yml`](.github/workflows/demo.yml)).
In the repository settings, Pages must use "GitHub Actions" as its source.
`mock/browser.mjs` runs the mock API in the page and keeps its state in IndexedDB.

### Sample books

`demo` holds two books with our own exercises. `node scripts/demo-book/build.mjs travel-english` rebuilds one of them from
`scripts/demo-book/travel-english.mjs` (needs ffmpeg with flite; `CHROMIUM_PATH` picks another Chromium than
Playwright's). In the book files `{answer|width|variant}` marks a gap and `*` marks the correct option.
