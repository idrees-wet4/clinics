import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.smiledentalclinic.jo";

  const staticPages = [
    { url: baseUrl, priority: 1 },
    { url: `${baseUrl}/services`, priority: 0.9 },
    { url: `${baseUrl}/doctors`, priority: 0.9 },
    { url: `${baseUrl}/blog`, priority: 0.8 },
  ];

  return staticPages.map((page) => ({
    url: page.url,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: page.priority,
  }));
}

