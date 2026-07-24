import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://wolf-of-wall-street-experience.vercel.app", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
