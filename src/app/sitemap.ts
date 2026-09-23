import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/pizza-blanche-fromage-fondu-feu-de-bois.webp`,
        `${SITE_URL}/images/double-burger-poulet-pain-maison-presto.webp`,
        `${SITE_URL}/logo.webp`,
      ],
    },
  ];
}

