import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const REQUIRED_PUBLIC_IMAGES = [
  "banquet-hall",
  "celebration-party",
  "dining-ambiance",
  "hero-palace",
  "pool-resort",
  "resort-grounds",
  "suite-deluxe",
  "suite-family",
  "suite-royal",
  "wedding-lawn",
] as const;

function hasValidJpegFile(filePath: string): boolean {
  try {
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size < 1024) return false;
    const fd = fs.openSync(filePath, "r");
    try {
      const header = Buffer.alloc(2);
      fs.readSync(fd, header, 0, 2, 0);
      // Reject empty files or Git LFS pointer text files (must begin with JPEG SOI 0xFF 0xD8)
      return header[0] === 0xff && header[1] === 0xd8;
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return false;
  }
}

/**
 * Ensures all 10 hotel photographs exist as valid binary JPEGs inside
 * `public/images/` during `next build` on Vercel. If the originals are already
 * present, leaves them completely untouched. If binary files were omitted by a
 * Git sync or replaced by Git LFS pointer files, restores the exact original
 * photographs from pure-ASCII `src/lib/image-assets/*.ts` modules.
 */
function ensurePublicImagesPresent(): void {
  try {
    const candidateRoots = [
      process.cwd(),
      path.dirname(fileURLToPath(import.meta.url)),
    ];
    const projectRoot = candidateRoots.find((dir) =>
      fs.existsSync(path.join(dir, "src", "lib", "image-assets"))
    );
    if (!projectRoot) return;

    const publicImagesDir = path.join(projectRoot, "public", "images");
    const assetsDir = path.join(projectRoot, "src", "lib", "image-assets");

    let restored = 0;
    for (const slug of REQUIRED_PUBLIC_IMAGES) {
      const targetPath = path.join(publicImagesDir, `${slug}.jpg`);
      if (hasValidJpegFile(targetPath)) continue;

      const sourcePath = path.join(assetsDir, `${slug}.ts`);
      if (!fs.existsSync(sourcePath)) continue;

      const sourceText = fs.readFileSync(sourcePath, "utf8");
      const match = sourceText.match(
        /IMAGE_BASE64\s*=\s*"([A-Za-z0-9+/=]+)"/
      );
      if (!match?.[1]) continue;

      const binary = Buffer.from(match[1], "base64");
      if (binary.length < 1024 || binary[0] !== 0xff || binary[1] !== 0xd8) {
        continue;
      }

      fs.mkdirSync(publicImagesDir, { recursive: true });
      fs.writeFileSync(targetPath, binary);
      restored++;
    }

    if (restored > 0) {
      console.log(
        `[VIRAAT] Restored ${restored} missing public/images/*.jpg asset(s) for production deployment.`
      );
    }
  } catch {
    // Non-fatal on read-only runtime filesystems; client dynamic fallback remains active.
  }
}

ensurePublicImagesPresent();

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async headers() {
    return [
      {
        // Public /images/* files use revalidating cache headers so replacing a
        // photo with the same filename updates reliably on Vercel's Edge CDN.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
