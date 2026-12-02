import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/siteConfig";

/**
 * Generated (not static) so the sitemap URL follows NEXT_PUBLIC_SITE_URL.
 * The admin area is disallowed for crawlers on top of its noindex meta.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
