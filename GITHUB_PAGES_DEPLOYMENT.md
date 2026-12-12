# GitHub Pages Deployment

The site is built with React, Vite, and `BrowserRouter`. The workflow in
`.github/workflows/deploy-pages.yml` builds the site and publishes `dist/` to
GitHub Pages whenever a commit reaches `main` or the workflow is started
manually. It also publishes an `index.html` copy as `404.html` so direct links
to app routes continue to work on Pages.

## Custom domain

The production build uses the root path (`base: '/'`) for the custom domain
`thebigwishwedding.com`. `public/CNAME` adds the custom domain to each Pages
artifact. Once the workflow is deployed from `main`, GitHub Pages must use
**GitHub Actions** as its build and deployment source, with
`thebigwishwedding.com` configured as the custom domain.

GitHub Pages controls the HTTP cache headers for this site; it does not support
repository-defined `Cache-Control` headers such as a `_headers` file. This
repository has no service worker or application-level hard cache. Vite emits
content-hashed names for bundled JavaScript and CSS, and video assets use WebM
URLs. For explicit `no-store` headers, host the site behind a service that
supports configuring response headers.

Configure the DNS records at the domain's DNS provider as required by GitHub
Pages. This repository does not change DNS records. Enable **Enforce HTTPS**
once GitHub Pages confirms the domain is verified and the certificate is ready.

## Build locally

Use Node.js 20 or later:

```bash
npm ci
npm run build
```

The production output is in `dist/`. Public files, including `CNAME`, are copied
from `public/` automatically. The deployment workflow adds the SPA fallback
after the build.

## Verify deployment

Check the `Deploy to GitHub Pages` workflow in the repository's Actions tab.
After it succeeds, verify the home page and direct routes such as
`https://thebigwishwedding.com/gallery` and `https://thebigwishwedding.com/story`.
Confirm images and videos load, and check the browser console and Network panel
for errors.
