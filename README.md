# ∮ Ap⋴x — Utkarsh Kashyap

*Think Deeper. Strive Higher. Become More.*

A dark, cinematic single-page experience for the philosophy brand **∮ Ap⋴x** and the writing of
Utkarsh Kashyap: discipline, ambition, self-mastery, growth, and the book
**EGO TAKES YOU WHERE POTENTIAL CAN'T.**

## Stack

- **Vite 8 + React 19** client, no UI framework — hand-written design system in `src/styles.css`
- **Express 5** server (`server/index.js`) serving the built client and the small JSON API
- Self-hosted fonts via `@fontsource` (Cormorant Garamond for headings, Inter for body)

## Structure

```
index.html              HTML shell, metadata, favicon
src/main.jsx            entry, font imports, styles
src/App.jsx             shell: preloader, scroll progress, active-section tracking
src/components/         Nav, Footer, ApexMark (SVG wordmark), Reveal (scroll animation)
src/sections/           Home, About, Philosophy, Vision, Books, Reviews, Quotes, Writing, Connect
src/styles.css          design tokens, layout, components, responsive rules
public/images/          hero.svg, portrait.svg, book-cover.svg
server/index.js         static hosting + /api/health, /api/quotes, /api/contact
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#040405` | page base |
| `--charcoal` | `#08080b` | alternating sections |
| `--midnight` | `#070a12` | cold blue-black wash |
| `--gold` | `#c8a15c` | rules, labels, accents |
| `--gold-bright` | `#e7c98d` | hover and highlight |
| `--ivory` | `#f3ede1` | primary type |

Grain, vignette and soft golden light are layered in CSS pseudo-elements; nothing is fetched
from a third-party CDN.

## Imagery

The workspace arrived without uploaded photographs, so `public/images/` contains hand-authored
SVG artwork (hero landscape, backlit portrait, typographic book cover) that matches the brand's
dark-gold direction. To use real photographs, drop them in `public/images/` and update the `src`
in `src/sections/Home.jsx`, `src/sections/About.jsx` and `src/sections/Books.jsx`.

## API

- `GET /api/health` — `{ status: "ok" }`
- `GET /api/quotes` — rotating quotes and sources
- `POST /api/contact` — validated, rate-limited per IP; messages are kept in memory only, so
  connect a mail provider or database before relying on it in production

## Develop

```bash
npm install
npm run dev      # Vite on :3000, proxies /api to the server
npm run build    # production bundle in dist/
npm start        # Express on 0.0.0.0:$PORT serving dist/ and the API
```

## Deploy

The `Dockerfile` builds the client in an Alpine Node stage, prunes dev dependencies, and runs the
Express server as a non-root user on port 3000.
