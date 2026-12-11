import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/* Built once at build time, which the static preview export also needs. */
export const dynamic = "force-static";

/** /robots.txt — open to search engines, except the staff-only pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/email-signature.html"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
