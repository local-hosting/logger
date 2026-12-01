# Live demo on GitHub Pages

The browser adapter demo ships to **[https://local-hosting.github.io/logger/](https://local-hosting.github.io/logger/)** via the **pages** workflow (`.github/workflows/pages.yml`).

## One-time: enable Pages on the repo

GitHub must have **Pages** turned on with **GitHub Actions** as the source. Without this, `deploy-pages` fails with HTTP 404 (`Ensure GitHub Pages has been enabled`).

1. **Settings** → **Pages** → **Build and deployment** → **Source**: **GitHub Actions**.
2. Or with `gh` (org admin):

```bash
gh api -X POST repos/local-hosting/logger/pages -f build_type=workflow
```

Expected site URL for this repository: `https://local-hosting.github.io/logger/` (org site + repo name).

## CI deploy

On push to `main` (and `dev`) when demo-related paths change, or via **Actions** → **pages** → **Run workflow**:

1. `yarn demo:browser:build` → static files under `docs/demo/` (gitignored locally; artifact only).
2. Upload artifact → `deploy-pages` to the `github-pages` environment.

## Local

```bash
yarn demo:browser          # dev server (port 5179)
yarn demo:browser:build    # production build → docs/demo/
yarn demo:browser:preview  # serve the build locally
```

Vite `base: "./"` keeps asset URLs relative so the same build works on GitHub Pages and any static host.