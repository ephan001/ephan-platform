
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ephantechnologies.co.ke";

  const routes = [
    "",
    "/about",
    "/services",
    "/platforms",
    "/platforms/wattmetric",
    "/platforms/rbo",
    "/platforms/tawihub",
    "/portfolio",
    "/insights",
    "/insights/company-news",
    "/insights/product-updates",
    "/insights/technology-insights",
    "/insights/guides-resources",
    "/downloads",
    "/faq",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
