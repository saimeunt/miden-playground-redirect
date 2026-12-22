# miden-playground-redirect

Reverse proxy that serves the Miden Playground at
[playground.miden.xyz](https://playground.miden.xyz).

It is a Next.js project on Vercel with no pages of its own. A single rewrite in
[`next.config.ts`](next.config.ts) forwards every path to the Cloudflare Worker
that hosts the web app, and the browser's URL stays the same.

To point the domain at another Worker, change `PLAYGROUND_ORIGIN` in
`next.config.ts`. Check that the new Worker serves the app first: merging to
`main` deploys to production.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000, proxies to the live Worker
```

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `pnpm build`     | Production build                      |
| `pnpm lint`      | Check linting, formatting and imports |
| `pnpm format`    | Apply Biome's fixes                   |
| `pnpm typecheck` | Type-check with TypeScript            |
