// basePath/output additions: wiring this repo into the
// projects.deepromallick.com portal, which serves it at
// /kawaiiculator behind a reverse proxy that does not strip the
// prefix — same pattern as ../admin/finance-dashboard's /my-finance.
const basePath = "/kawaiiculator";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
