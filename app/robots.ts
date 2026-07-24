import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://wolf-of-wall-street-experience.vercel.app/sitemap.xml",
  };
}
