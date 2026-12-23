import type { MetadataRoute } from "next";

import { publishedProjects } from "@/data/projects";
import { seoConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = seoConfig;
  if (!siteUrl) return [];

  const paths = ["/", "/services", "/contact", "/privacy"];

  if (publishedProjects.length) {
    paths.push(
      "/work",
      ...publishedProjects.map(({ slug }) => `/work/${slug}`),
    );
  }

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
