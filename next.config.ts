import type { NextConfig } from "next";

/** The Cloudflare Worker that serves the Miden Playground web app. */
const PLAYGROUND_ORIGIN = "https://miden-playground-web.walnuthq.workers.dev";

const nextConfig: NextConfig = {
  rewrites: async () => ({
    // `beforeFiles` runs ahead of this app's own routes and files, so every
    // path goes to the Worker.
    beforeFiles: [
      {
        source: "/:path*",
        destination: `${PLAYGROUND_ORIGIN}/:path*`,
      },
    ],
  }),
};

export default nextConfig;
