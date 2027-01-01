import type { MetadataRoute } from "next";
import { blog, coverPath, postPath, posts } from "@/lib/blog";
import { blogEs, coverPathEs, postPathEs, postsEs } from "@/lib/blog-es";
import { blogMx, coverPathMx, postPathMx, postsMx } from "@/lib/blog-mx";
import { blogNg, coverPathNg, postPathNg, postsNg } from "@/lib/blog-ng";
import { blogPt, coverPathPt, postPathPt, postsPt } from "@/lib/blog-pt";
import { freeTools, toolPath, toolsIndex } from "@/lib/free-tools";
import { aboutUrl } from "@/lib/schema";
import { homeLanguages, homes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // The home page in each language, each naming the others.
    ...homes.map(({ path }) => ({
      url: path === "/" ? site.url : site.url + path,
      lastModified: site.lastUpdated,
      alternates: { languages: homeLanguages },
    })),
    { url: aboutUrl, lastModified: site.lastUpdated },
    {
      url: site.url + toolsIndex.path,
      lastModified: freeTools.map((tool) => tool.updated).sort().at(-1),
    },
    ...freeTools.map((tool) => ({ url: site.url + toolPath(tool), lastModified: tool.updated })),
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
    {
      url: site.url + blogNg.path,
      lastModified: postsNg.map((post) => post.updated).sort().at(-1),
    },
    ...postsNg.map((post) => ({
      url: site.url + postPathNg(post),
      lastModified: post.updated,
      images: [site.url + coverPathNg(post)],
    })),
  ];
}
