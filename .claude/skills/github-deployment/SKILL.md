---
name: github-deployment
description: Build, verify and deploy this site to GitHub Pages via GitHub Actions. Use when changing the workflow, base path, or shipping a release.
---

# GitHub deployment

- Repo: `DarkLordGeo/agentic_finances`, branch `main`. Site: https://darklordgeo.github.io/agentic_finances/
- Vite `base` is `/agentic_finances/` (override with `BASE_PATH`). Asset URLs in `index.html` use `%BASE_URL%`; canonical/OG URLs are absolute.
- Workflow `.github/workflows/deploy.yml`: `npm ci` -> typecheck -> lint -> build -> Playwright -> `configure-pages@v6` -> `upload-pages-artifact@v5` -> `deploy-pages@v5`. Top-level `permissions: contents: read`; only the deploy job gets `pages: write` + `id-token: write`.
- One-time setup: Settings -> Pages -> Source: GitHub Actions. `configure-pages` fails with "Get Pages site failed" until this is set.
- Never commit `.env*`, tokens or real business data. `.gitignore` covers env files and test output.

## Release checklist
1. `npm run check` and `PW_CHROME_PATH=... npx playwright test` locally (all green).
2. Push to `main`; watch the run (`gh run watch` or the Actions tab).
3. Verify live: open the URL, check console for errors, confirm `/agentic_finances/assets/*` load (no 404s), run the demo approval flow, check 375px layout.
4. Only report "deployed" after step 3 succeeds.
