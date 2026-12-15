import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site has no backend: `next build` writes plain static files to ./out,
  // which can be uploaded to any web host.
  output: "export",
  // /about/ -> out/about/index.html, so clean URLs work on every static host.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Keep the build rooted in this folder even if a stray lockfile exists higher up.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
