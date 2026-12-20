import type { MetadataRoute } from "next";
import { blog, coverPath, postPath, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: site.lastUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: site.url + blog.path,
      lastModified: posts.map((post) => post.updated).sort().at(-1),
    },
    ...posts.map((post) => ({
      url: site.url + postPath(post),
      lastModified: post.updated,
      images: [site.url + coverPath(post)],
    })),
  ];
}
