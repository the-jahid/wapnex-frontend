import type { MetadataRoute } from "next";
import { blogLanguages, blogs } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(blogLanguages).map(([lang, path]) => [lang, site.url + path]),
  );
  const lastUpdate = Object.values(blogs).flatMap(({ posts }) => posts.map((post) => post.published)).sort().at(-1);
  return [
    {
      url: site.url,
      lastModified: site.lastUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...Object.values(blogs).flatMap(({ path, posts }) => [
      { url: site.url + path, lastModified: lastUpdate, alternates: { languages } },
      ...posts.map((post) => ({
        url: `${site.url}${path}/${post.slug}`,
        lastModified: post.published,
      })),
    ]),
  ];
}
