import type { NextConfig } from "next";

/** The Cloudflare Worker that serves the Miden Playground web app. */
const PLAYGROUND_ORIGIN = "https://miden-playground-web.walnuthq.workers.dev";

const nextConfig: NextConfig = {
  // Nothing here uses next/image, so don't expose the image optimizer.
  images: { unoptimized: true },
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
