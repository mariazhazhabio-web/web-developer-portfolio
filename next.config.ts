import type { NextConfig } from "next";

// Static export: the portfolio is plain HTML/CSS/JS after `npm run build` (folder out/),
// so it can be hosted free on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
