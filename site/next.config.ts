import type { NextConfig } from "next";

// Bangkok Radar's website, published to GitHub Pages. Pages serves it from a
// subpath (/bangkok-weather); the deploy workflow sets this from the Pages
// configuration.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  transpilePackages: ["gui-mellow"],
  experimental: { optimizePackageImports: ["gui-mellow"] },
};

export default config;
