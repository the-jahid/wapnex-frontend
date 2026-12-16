import type { Metadata } from "next";
import { blog, type Post } from "@/lib/blog";
import { site } from "@/lib/site";

export function blogMetadata(post?: Post): Metadata {
  const { title, description } = post ?? blog;
  const path = post ? `/blog/${post.slug}` : "/blog";
  const images = [{ url: `${path}/opengraph-image`, width: 1200, height: 630, alt: title }];

  return {
    title: post && title.includes(site.name) ? { absolute: title } : title,
    description,
    keywords: null,
    alternates: { canonical: path },
    openGraph: {
      ...(post
        ? { type: "article", publishedTime: post.published, section: post.category, authors: [site.url] }
        : { type: "website" }),
      title,
      description,
      siteName: site.name,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function formatDate(published: string) {
  return new Date(published).toLocaleDateString("en-GB", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
