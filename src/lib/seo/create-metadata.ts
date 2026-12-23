import type { Metadata } from "next";

import { absoluteUrl, seoConfig } from "./config";

type CreateMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
}: CreateMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const image = absoluteUrl("/share-image");
  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: seoConfig.defaultTitle }]
    : undefined;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    keywords: [...new Set([...seoConfig.keywords, ...keywords])],
    robots: { index: Boolean(canonical) && !noIndex, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: seoConfig.siteName,
      locale: seoConfig.locale,
      type: "website",
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}
