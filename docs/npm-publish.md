# Publish `@local-hosting/logger` on npmjs.com

**Default: GitHub Actions + [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) (OIDC).** No long-lived `NPM_TOKEN` and no laptop OTP for routine releases.

Maintainer docs: [GitHub Pages live demo](./github-pages.md).

## One-time: Trusted Publisher on npmjs.com

`@local-hosting/logger` already exists on npmjs (placeholder `0.0.0-stage`). Link CI before the first real release:

1. [npmjs.com](https://www.npmjs.com) → **Packages** → **`@local-hosting/logger`** → **Settings** → **Trusted publishing** → **GitHub Actions**.
2. Add:

   | Organization or user | Repository | Workflow filename |
   | --- | --- | --- |
   | `local-hosting` | `logger` | `publish-npmjs.yml` |

3. Enable **Allow `npm publish`** (direct publish, not staged-only).
4. `package.json` **`repository.url`** must be `https://github.com/local-hosting/logger`.

Workflow grants `id-token: write`; `setup-node` uses **Node 26** (`TOOLCHAIN_NODE`) and `registry-url: https://registry.npmjs.org`; `scripts/publish-npmjs.sh` passes `--provenance` on GitHub-hosted runners. Local and CI: **Node ≥ 26** (`engines`).

## CI release

1. Merge to `main` (version in `package.json`).
2. **Actions** → **Publish npmjs.com** → **Run workflow** (or push tag `v*`).

Verify:

```bash
npm view @local-hosting/logger version --registry=https://registry.npmjs.org
```

## Optional laptop bootstrap (avoid if Trusted Publishing works)

Use **`npm stage publish` / `npm stage approve`** only when the package name does not exist on npm yet and you cannot configure Trusted Publishing. That path requires **2FA at approve time** — it is not CI/OIDC.

If a staged `0.1.7` is still open from an old laptop attempt, reject it in the [npm staging UI](https://www.npmjs.com) or run `npm stage reject <stage-id>` after CI is wired so **`Publish npmjs.com`** owns the first real `0.1.7`.

## Consumers

Geokit and siblings install `@local-hosting/logger` from public npmjs — no GitHub Packages token for logger.