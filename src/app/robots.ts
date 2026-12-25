import type { MetadataRoute } from "next";

const SITE_URL = "https://artesemaroma.konnexy.com.br";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/produtos", "/guias", "/sobre", "/duvidas", "/contato"],
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          // Filtered catalog and cart pages must remain crawlable so the
          // crawler sees their existing noindex metadata and headers.
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
