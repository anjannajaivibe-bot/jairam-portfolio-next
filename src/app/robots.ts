import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://jairam.jaivibe.com/sitemap.xml",
    host: "https://jairam.jaivibe.com",
  };
}
