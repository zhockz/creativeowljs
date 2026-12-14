import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain HTML site to /out that you can
  // upload to any hosting (public_html, Netlify, Vercel, GitHub Pages...).
  // Remove this line if you deploy to Vercel and want server features later.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
