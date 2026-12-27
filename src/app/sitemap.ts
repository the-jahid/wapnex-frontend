import type { MetadataRoute } from "next";
import { blog, coverPath, postPath, posts } from "@/lib/blog";
import { blogEs, coverPathEs, postPathEs, postsEs } from "@/lib/blog-es";
import { blogMx, coverPathMx, postPathMx, postsMx } from "@/lib/blog-mx";
import { blogPt, coverPathPt, postPathPt, postsPt } from "@/lib/blog-pt";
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
    {
      url: site.url + blogPt.path,
      lastModified: postsPt.map((post) => post.updated).sort().at(-1),
    },
    ...postsPt.map((post) => ({
      url: site.url + postPathPt(post),
      lastModified: post.updated,
      images: [site.url + coverPathPt(post)],
    })),
    {
      url: site.url + blogEs.path,
      lastModified: postsEs.map((post) => post.updated).sort().at(-1),
    },
    ...postsEs.map((post) => ({
      url: site.url + postPathEs(post),
      lastModified: post.updated,
      images: [site.url + coverPathEs(post)],
    })),
    {
      url: site.url + blogMx.path,
      lastModified: postsMx.map((post) => post.updated).sort().at(-1),
    },
    ...postsMx.map((post) => ({
      url: site.url + postPathMx(post),
      lastModified: post.updated,
      images: [site.url + coverPathMx(post)],
    })),
  ];
}
