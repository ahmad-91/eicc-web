import type { NextConfig } from "next";
import path from "path";

const src = path.resolve(__dirname, "src");

const nextConfig: NextConfig = {
  // Keep tracing rooted to this app (avoids picking parent lockfiles)
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
  turbopack: {
    resolveAlias: {
      "@": src,
      components: path.join(src, "components"),
      views: path.join(src, "views"),
      store: path.join(src, "store"),
      utils: path.join(src, "utils"),
      context: path.join(src, "context"),
      css: path.join(src, "css"),
      hooks: path.join(src, "hooks"),
      types: path.join(src, "types"),
      api: path.join(src, "api"),
      i18n: path.join(src, "i18n"),
      constants: path.join(src, "constants"),
      functions: path.join(src, "functions"),
      skelton: path.join(src, "skelton"),
      data: path.join(src, "data"),
      assets: path.join(src, "assets"),
      lib: path.resolve(__dirname, "lib"),
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": src,
      components: path.join(src, "components"),
      views: path.join(src, "views"),
      store: path.join(src, "store"),
      utils: path.join(src, "utils"),
      context: path.join(src, "context"),
      css: path.join(src, "css"),
      hooks: path.join(src, "hooks"),
      types: path.join(src, "types"),
      api: path.join(src, "api"),
      i18n: path.join(src, "i18n"),
      constants: path.join(src, "constants"),
      functions: path.join(src, "functions"),
      skelton: path.join(src, "skelton"),
      data: path.join(src, "data"),
      assets: path.join(src, "assets"),
      lib: path.resolve(__dirname, "lib"),
    };
    return config;
  },
};

export default nextConfig;
