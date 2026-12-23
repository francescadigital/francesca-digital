import { absoluteUrl, seoConfig } from "@/lib/seo";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    description: seoConfig.description,
    logo: absoluteUrl("/brand/channel.svg"),
    image: absoluteUrl("/share-image"),
    knowsAbout: [...seoConfig.keywords],
  };
}
