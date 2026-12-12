# GitHub Pages Deployment Guide

This guide publishes **The Big Wish Wedding Company** to GitHub Pages.

Repository: `Viveksapra3/big-wish-wedding`

The site is a React single-page application built with Vite. GitHub Pages hosts static files, so the production build must use the repository subpath and the React routes must have an SPA fallback.

## 1. Confirm the deployment requirements

Use Node.js 20 or later and npm.

Before publishing:

```bash
npm install
npm run build
```

The build must finish without TypeScript or Vite errors and create the `dist/` directory.

## 2. Configure the Vite base path

GitHub Pages will serve this project at:

```text
https://viveksapra3.github.io/big-wish-wedding/
```

Add the repository base to `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/big-wish-wedding/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
```

For a custom domain or a user/organization Pages site, set `base: '/'` instead.

Do not add a leading repository name to links that are already processed by Vite. Existing public-folder URLs such as `/videos/carousel/f1.mp4` must be made base-aware in React code:

```ts
const baseUrl = import.meta.env.BASE_URL;
videoSrc: `${baseUrl}videos/carousel/f1.mp4`,
```

This is especially important for Vite builds under `/big-wish-wedding/`. For example, `/videos/...` can resolve to `https://viveksapra3.github.io/videos/...` instead of the repository subpath.

## 3. Preserve direct page routes

The app uses `BrowserRouter`. GitHub Pages may return a 404 if someone opens a direct URL such as `/big-wish-wedding/gallery`.

Create `public/404.html` with this SPA fallback:

```html
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Redirecting...</title>
  </head>
  <body>
    <script>
      const repoBase = '/big-wish-wedding/';
      const path = window.location.pathname;
      const query = window.location.search;
      const hash = window.location.hash;
      const route = path.startsWith(repoBase)
        ? path.slice(repoBase.length)
        : path.replace(/^\/+/, '');

      window.location.replace(
        repoBase + '#/' + route + query + hash
      );
    </script>
  </body>
</html>
```

This example requires switching `BrowserRouter` to `HashRouter` in `src/App.tsx`:

```tsx
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
```

With `HashRouter`, public URLs use fragments:

```text
https://viveksapra3.github.io/big-wish-wedding/#/gallery
https://viveksapra3.github.io/big-wish-wedding/#/weddings
```

Hash routing avoids the 404 fallback script if `HashRouter` is used directly. Do not add both redirect mechanisms unless they are tested together.

## 4. Add the GitHub Actions workflow

Create `.github/workflows/deploy-pages.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Configure Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

## 5. Merge and publish

1. Commit the Vite routing and public-asset changes.
2. Merge the pull request into `main`.
3. Open the repository **Actions** tab.
4. Confirm that **Deploy to GitHub Pages** completes successfully.

GitHub Pages may take a few minutes to start serving the first deployment.

## 6. Configure Pages in GitHub

In GitHub:

1. Open `Viveksapra3/big-wish-wedding`.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save the settings.
5. Open **Actions** and run the workflow manually if it has not started automatically.

Do not select the `docs/` or `root` branch source if the deployment workflow will publish `dist/`.

## 7. Verify the website

Test the published home page and every route used by the navigation.

```text
https://viveksapra3.github.io/big-wish-wedding/
https://viveksapra3.github.io/big-wish-wedding/#/story
https://viveksapra3.github.io/big-wish-wedding/#/gallery
https://viveksapra3.github.io/big-wish-wedding/#/contact
https://viveksapra3.github.io/big-wish-wedding/#/weddings
```

For each route, verify:

- The page title loads correctly.
- Navigation works by click and by direct browser refresh.
- Images and videos load from the repository subpath.
- The carousel plays all four videos in order.
- Fonts and animation scripts load without console errors.
- Mobile layout, WhatsApp, call links and the route fallback work.

Open browser developer tools and check the **Network** tab for 404 responses. A 404 for an image or video usually means the media path is still root-relative.

## 8. Optional custom domain

For a custom domain:

1. Set `base: '/'` in `vite.config.ts`.
2. In GitHub Pages settings, enter the custom domain.
3. Configure the DNS records required by GitHub.
4. Enable **Enforce HTTPS** after DNS validation completes.
5. Remove the repository subpath from media URLs or use `import.meta.env.BASE_URL` consistently.

## 9. Troubleshooting

### Blank page

- Confirm `base` matches `/big-wish-wedding/`.
- Confirm the Pages source is GitHub Actions.
- Confirm `dist/index.html` exists in the workflow artifact.
- Check the browser console for JavaScript MIME or module-loading errors.

### Images or videos return 404

- Use `import.meta.env.BASE_URL` for public assets instead of root-relative paths.
- Confirm files are inside `public/videos/`, `public/images/`, or another folder copied into `dist/`.
- Rebuild after moving or renaming media.
- Check capitalization because GitHub Pages is case-sensitive.

### Direct routes return 404

- Use `HashRouter` or add and test an SPA fallback for `BrowserRouter`.
- Do not mix hash routing and history-routing redirect logic.

### Stale content

- Perform a hard refresh.
- Confirm the Actions deployment completed.
- Add a cache-busting build and redeploy if browser/CDN caching is stale.

### Large videos load slowly

- Keep MP4s H264/AAC, ideally 1080p or lower.
- Add lazy loading or a poster image where appropriate.
- Keep each public-facing carousel clip reasonably compressed.
- Run `npm run build` again after replacing media.
