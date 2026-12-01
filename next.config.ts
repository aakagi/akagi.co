import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static: `next build` writes plain files to `out/` for Cloudflare Pages.
  output: "export",
  // Static export has no image optimization server.
  images: { unoptimized: true },
  // Put the (tiny) stylesheet in the HTML so it is not a render-blocking request.
  experimental: { inlineCss: true },
  pageExtensions: ["ts", "tsx", "mdx"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
