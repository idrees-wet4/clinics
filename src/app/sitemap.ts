import type { MetadataRoute } from "next";

const services = [
  "زراعة-الأسنان",
  "تبييض-الأسنان",
  "تقويم-الأسنان",
  "ابتسامة-هوليود",
  "علاج-العصب",
  "حشوات-تجميلية",
  "أسنان-الأطفال",
  "خلع-الأسنان",
  "تنظيف-الأسنان",
];

const locations = ["عمان", "الأردن"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.smiledentalclinic.jo";

  const serviceUrls = services
    .map((service) => ({
      url: `${baseUrl}/services/${service}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))
    .flatMap((s) =>
      locations.map((loc) => ({
        ...s,
        url: `${s.url}/${loc}`,
        priority: 0.7,
      }))
    );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...serviceUrls,
    {
      url: `${baseUrl}/#services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/#faq`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/#blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
