# Socket supply-chain scans in CI

This repo uses the **Socket GitHub App** on **localhosting**. PRs show **Socket Security: Pull Request Alerts** and **Socket Security: Project Report** check runs. Repo config: [`socket.yml`](../socket.yml).

## Block merges on alerts

### Required checks on `main` (enforced)

Branch protection on this repo requires **strict** up-to-date:

| Check | Source |
| --- | --- |
| `check` | [`ci.yml`](../.github/workflows/ci.yml) |
| **Socket Security: Pull Request Alerts** | Socket GitHub App (`app_id` 156372) |

Socket runs on **every PR**; **Project Report** on `main` after merge is informational.

### Org policy

In [Socket → Policies](https://socket.dev/dashboard), set **Critical** / **High** to **Error** when failing alerts should block merges (use **Warn** while rolling out).

Canonical maintainer notes: [geokit `socket-ci.md`](https://github.com/local-hosting/geokit/blob/main/docs/socket-ci.md) (`gh api` snippet for other repos).

Do not add the Python `socketcli` GitHub Action here if the app is installed — see [Socket scan from CI/CD](https://docs.socket.dev/docs/sca-ci).

## Published package vs repo scan

| Target | What Socket grades |
| --- | --- |
| npm `@local-hosting/logger@x.y.z` | Tarball runtime deps (`pino`, `js-yaml`) + registry metadata |
| `logger@main` (org SBOM) | Full lockfile including Vitest, Vite, demo servers |

Bump dev deps to clear org alerts; bump semver releases for npm page maintenance signals.

See also [npm-publish.md](./npm-publish.md).