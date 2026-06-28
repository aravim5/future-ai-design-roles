# Future of AI Design Roles

A single-page constellation site mapping 8 emerging AI design roles, for leaders planning team structure. Adapted from MC Dean, *A Constellation of Emerging Design Roles*.

Built with **React + Vite + Framer Motion**. Clean light glassmorphism theme over a constellation of cursor-reactive role cards. All content lives as a typed array at the top of [`src/App.jsx`](src/App.jsx) — no backend, mock content only.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

- `src/App.jsx` — the entire app: the `ROLES` data array, constellation, role detail panel, legend, and closing.
- `src/index.css` — design tokens (palette, glass surfaces) and base styles.

## Editing content

Each role is one object in the `ROLES` array. Fields are marked in comments as `[MAP]` (verbatim from the source) or `[ADDED]` (written for the leader audience — review for voice/accuracy).
