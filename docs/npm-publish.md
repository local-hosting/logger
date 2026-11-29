# Publish `@local-hosting/logger` on npmjs.com

Same flow as [geokit npmjs publish](https://github.com/local-hosting/geokit/blob/main/docs/npmjs-publish.md) (Trusted Publishing + optional `npm stage publish` bootstrap).

1. **Trusted publishing:** npm → `@local-hosting/logger` → **Trusted publishing** → GitHub Actions: `local-hosting` / `logger` / **`publish-npmjs.yml`** → allow **`npm publish`**.
2. **First version:** `npm stage publish` + `npm stage approve` locally if the package does not exist yet.
3. **CI:** Actions → **Publish npmjs.com**.

Consumers (geokit): `npm install @local-hosting/logger` — no GitHub Packages token.