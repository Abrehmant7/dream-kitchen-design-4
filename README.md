# Dream Kitchen & Bath — Vercel-ready source

This is a portable HTML, CSS, and JavaScript build of the approved third design. It has no third-party runtime or build dependencies.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Production build

```bash
npm run build
```

The deployable site is generated in `dist/`.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Vercel reads `vercel.json`, runs `npm run build`, and publishes `dist/`.
4. No environment variables or additional settings are required.

## Editing

- `index.html` — page structure and content
- `styles.css` — responsive styling and animations
- `script.js` — scroll-reveal behavior
- `public/images/` — project imagery
