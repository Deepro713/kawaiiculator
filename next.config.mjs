// basePath/output additions: wiring this repo into the
// projects.deepromallick.com portal, which serves it at
// /kawaiiculator behind a reverse proxy that does not strip the
// prefix — same pattern as ../admin/finance-dashboard's /my-finance.
const basePath = "/kawaiiculator";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export, not "standalone", since 2026-07-28.
  //
  // This app is entirely client-side — every page is a "use client" component,
  // there are no API routes, no server actions, no next/image and no dynamic
  // params — so nothing here needed a Node process at runtime. It ran one
  // anyway, which meant redeploying it required `docker compose build && up -d`,
  // which meant the deploy watcher would have needed the Docker socket. That
  // socket is root-equivalent on a box that also holds an encrypted finance
  // vault, so it was refused; exporting to plain files was the way to keep
  // automatic deploys instead. Caddy now serves ./out with a file_server handle,
  // exactly like the two Vite apps beside it, and there is no container.
  //
  // Cost of this: `next start`, ISR, and anything server-rendered are no longer
  // available here. Adding any of them means either going back to a container
  // and manual redeploys, or not doing it.
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
