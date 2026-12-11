import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { programs } from "@/data/programs";
import { site } from "@/data/site";

/* Built once at build time, which the static preview export also needs. */
export const dynamic = "force-static";

/** /sitemap.xml — every public page, so search engines find them all. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/programs", "/gallery", "/teacher", "/blog", "/contact", "/legal/privacy-policy"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/contact" || p === "/programs" ? 0.8 : 0.6,
    })),
    ...programs.map((p) => ({ url: `${site.url}/programs/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
  ];
}
