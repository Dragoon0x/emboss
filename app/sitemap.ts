import type { MetadataRoute } from "next";
import { components, docsPages } from "@/content/manifest";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...docsPages.map((page) => ({
      url: page.slug ? `${site.url}/docs/${page.slug}` : `${site.url}/docs`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...components.map((entry) => ({
      url: `${site.url}/docs/components/${entry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
