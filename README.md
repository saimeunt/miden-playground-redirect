# miden-playground-redirect

Reverse proxy that serves the Miden Playground at
[playground.miden.xyz](https://playground.miden.xyz).

There is no app and no build here. The rewrites in
[`vercel.json`](vercel.json) make Vercel forward every path to the Cloudflare
Worker that hosts the web app, and the browser's URL stays the same.

To point the domain at another Worker, change both `destination`s in `vercel.json`.
Check that the new Worker serves the app first: merging to `main` deploys to
production.

Keep `public/` empty. Vercel serves the files in it before it applies the
rewrite, so a file there would hide the Worker's.
