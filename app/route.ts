// Next.js needs at least one route to build. This one is never reached: the
// `beforeFiles` rewrite in next.config.ts proxies every request first.
export function GET() {
  return new Response("Not found", { status: 404 });
}
