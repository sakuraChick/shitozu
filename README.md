# Shitōzu / 紫藤図

> 生活に匂いをつける

A hentai website that sells socks.

**It's the website that is hentai, not me.**

---

## Stack

| | |
|---|---|
| Frontend | React 19, React Router 7, Vite 8, oxlint |
| Backend | FastAPI, Python 3.13, managed with uv |
| Database | MongoDB Atlas, accessed with the native async PyMongo driver |

Front end and back end are deployed on the **same origin**, so the client
requests `/api/...` as a relative path and neither side needs any CORS
configuration. Vite's dev proxy forwards the same path to the backend, which
keeps development same-origin too.

## Layout

```
frontend/
  index.html
  vite.config.js          dev proxy: /api -> localhost:8000
  public/images/          product images, served verbatim (see note below)
  src/
    main.jsx              entry
    app/App.jsx           routes and stylesheet imports
    api/                  HTTP client and endpoint wrappers
    hooks/                useAsyncData
    components/
      ui/                 primitives: ButtonLink, Input, Price, StockBadge, AsyncBoundary
      modules/            composites: NavBar, Hero, Footer, cards, QuantityPicker
      pages/              route targets
      layout/SiteLayout   NavBar + Outlet + Footer
    styles/               one stylesheet per page, plus site.css for tokens
    assets/               icons, and images referenced directly by components

backend/
  pyproject.toml
  dev.sh
  .env.example            copy to .env and fill in
  src/backend/
    main.py               FastAPI app and routes
    database/             Mongo client and product queries
    models/product.py     Pydantic model, also the API contract
```

## Running it

Both halves run at once, in separate terminals.

**Backend** — needs `backend/.env` with a `MONGODB_URI`. Copy `.env.example`
and fill it in; the real file is gitignored and must never be committed. Add
your machine's outbound IP to Atlas Network Access, or connections time out
rather than failing with a useful error.

```bash
cd backend
uv sync
./dev.sh          # uv run fastapi dev src/backend/main.py  -> :8000
```

**Frontend**

```bash
cd frontend
npm install
npm run dev       # -> :5173, proxying /api to :8000
npm run lint
npm run build
```

## Routes

**Pages** — `/`, `/stock`, `/stock/:productSlug`, `/about`, `/login`, and a
catch-all 404. `/login` sits outside `SiteLayout` so it renders without the
site navigation.

**API**

```
GET /api/products         -> [Product, ...]
GET /api/products/:slug   -> Product | 404
GET /ping-db              -> connection check
```

**Product**

```
slug         string                 unique, URL-safe
name         string
status       string                 display label, e.g. "COLLECTION"
price        number                 integer JPY
stock        number                 0 means sold out
image        string                 root-relative URL, e.g. /images/foo.PNG
imageAlt     string
description  string
details      [string, string][]     label/value pairs for the spec table
```

The Pydantic model in `backend/src/backend/models/product.py` is the single
definition of this shape. It emits `imageAlt` rather than `image_alt` via a
field alias, which is what the frontend consumes.

## Two decisions worth knowing before you change things

**Product images live in `frontend/public/`, not `src/assets/`.** The database
supplies each product's image path at runtime, and Vite's `import` resolves at
build time and emits a hashed filename — so a path read from an API response
can never resolve that way. `public/` is copied verbatim, which makes
`/images/<file>` a usable runtime URL. Images that are hardcoded in components
stay in `src/assets/` and keep the hashing, because they are known at build
time. The trade-off is that `public/` images bypass Vite entirely and ship at
their original size.

**Pages are split into a data layer and a presentation layer.** For example
`CharacterDetailRoute` resolves the slug, fetches, and handles loading and
failure; `CharacterDetailPage` takes props and only renders. Changing where the
data comes from touches the route file and nothing else. `useAsyncData` aborts
the previous request whenever the loader changes or the component unmounts,
which prevents a slow earlier response from overwriting a newer one — a real
race even in single-threaded JavaScript, because the thread is not shared but
the timeline is.

## Conventions

- `frontend/.oxlintrc.json` governs the frontend; run `npm run lint` before
  pushing.
- Code comments and commit messages are written in English. Japanese is used
  for user-facing copy only.
- `fetch` resolves for 404 and 500 — it only rejects on network failures — so
  `api/client.js` checks `response.ok` explicitly and raises `HttpError`.
  Do not bypass it.
- Never commit `.env`. If a credential does reach the repository, rotating it
  is the remedy; deleting the file does not remove it from history.
