import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wolf-of-wall-street-experience.vercel.app";
  const alternates = { languages: { en: `${baseUrl}/en`, ru: `${baseUrl}/ru` } };

  return ["en", "ru"].map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates,
  }));
}
