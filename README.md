# akagi.co

Personal site: [akagi.co](https://akagi.co).

Next.js (App Router), Tailwind CSS, and MDX, built as a static export and deployed to Cloudflare Pages.

## Develop

```bash
pnpm install
pnpm dev
```

## Scripts

| Script           | What it does                              |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Dev server at http://localhost:3000       |
| `pnpm lint`      | ESLint                                    |
| `pnpm typecheck` | TypeScript                                |
| `pnpm format`    | Prettier (`format:check` to verify only)  |
| `pnpm build`     | Build the static site into `out/`         |
| `pnpm preview`   | Build and run locally as Cloudflare Pages |
| `pnpm dep`       | Build and deploy to Cloudflare Pages      |

## Deploy

Every push to `main` deploys to production from CI (`.github/workflows/ci.yml`). It needs the `CLOUDFLARE_API_TOKEN` repo secret and the `CLOUDFLARE_ACCOUNT_ID` repo variable. `pnpm dep` deploys by hand.

## Routes

- `/`: bio, from `src/modules/home/bio.mdx`. Ships no JavaScript: `scripts/strip-js.mjs` removes it after the build, so nothing on this page can be interactive
- `/count-days`: select days on a year calendar and count them
- `/location`: calendar embed; calendar importers get an ICS feed (`functions/location.ts`, a Pages Function)
