/**
 * Set PREVIEW=1 to build a self-contained static copy of the site into
 * `out/` — every page as a plain HTML file with its assets beside it. That
 * folder can be opened straight from disk or hosted anywhere, which is how
 * the shareable preview is produced. A normal `npm run build` is unaffected.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

const preview = process.env.PREVIEW === "1";
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // The static export has no image optimiser, so the loader is bypassed.
    unoptimized: preview,
    remotePatterns: [{ protocol: "https", hostname: "framerusercontent.com" }],
  },
  ...(preview
    ? {
        output: "export",
        // /about -> /about/index.html, so plain file hosting resolves routes.
        trailingSlash: true,
        // No server means no route payloads to fetch, so the client router
        // would break on the first link click; and next/image resolves its
        // src to a root-absolute path, which misses when the export is served
        // from a subfolder. Plain anchors and plain images instead.
        webpack: (config) => {
          config.resolve.alias["next/link"] = path.join(
            root,
            "src/components/preview/PreviewLink.tsx"
          );
          config.resolve.alias["next/image"] = path.join(
            root,
            "src/components/preview/PreviewImage.tsx"
          );
          return config;
        },
      }
    : {}),
};

export default nextConfig;
