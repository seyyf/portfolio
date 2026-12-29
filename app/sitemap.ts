import type { MetadataRoute } from "next"

import { cases } from "@/data/work"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/cv`, changeFrequency: "monthly", priority: 0.9 },
    ...cases.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ]
}
