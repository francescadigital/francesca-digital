import type { MetadataRoute } from "next";

import { seoConfig } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seoConfig.siteName,
    short_name: "Francesca",

    description: seoConfig.description,

    start_url: "/",

    display: "standalone",

    background_color: "#0b1017",
    theme_color: "#0b1017",

    lang: seoConfig.language,

    icons: [
      {
        src: "/brand/channel.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
