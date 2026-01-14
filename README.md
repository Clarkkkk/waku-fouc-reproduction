# Waku FOUC reproduction (missing transitive CSS preloads)

> **Note**: This file is written by AI.

This repo reproduces a FOUC (flash of unstyled content) in Waku where CSS emitted for a module that is **dynamically imported** by a **client component** is **not preloaded in the SSR HTML `<head>`**.

## Reproduction steps

```bash
cd waku-fouc-reproduction
npm install
npm run build
npm run start
```

Open the page (default is `http://localhost:8080/`).

You should see the `.depBox` content render first without styles (no dark background / border), then become styled shortly after.

## Minimal evidence (no browser tools needed)

In another terminal:

```bash
node scripts/check.mjs
```

Expected on affected Waku versions:
- `dist/public/assets` contains `Dep-*.css`
- `dist/server/__vite_rsc_assets_manifest.js` has **empty** `clientReferenceDeps.*.css` (or at least missing `Dep-*.css`)
- SSR HTML `<head>` is missing `<link rel="stylesheet" href="...Dep-*.css">`

## Why it happens

- `src/ui/App.tsx` is a client component and immediately triggers `import('./Dep')`.
- `src/ui/Dep.tsx` imports `./dep.css`.
- Vite puts the CSS asset into `__vite__mapDeps` in the built JS chunk.
- Waku generates `dist/server/__vite_rsc_assets_manifest.js` and uses it to preload CSS for SSR.
- **Bug**: the manifest only includes *direct* CSS deps, not transitive CSS deps referenced via `__vite__mapDeps`.

## What to inspect (evidence)

- In `dist/server/__vite_rsc_assets_manifest.js`, `clientReferenceDeps.*.css` does **not** include the emitted `dep.css` asset.
- In the built client JS chunk, you can find `__vite__mapDeps` containing the emitted `.css` asset.
- In the SSR HTML response, `<head>` is missing a `<link rel="stylesheet" href="...dep.css...">`.

