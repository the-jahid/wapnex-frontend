import type { Metadata } from "next";
import { blogLanguages, blogs, type Blog, type Post } from "@/lib/blog";
import { site } from "@/lib/site";

export function blogMetadata(post?: Post, edition: Blog = blogs.en): Metadata {
  const { title, description } = post ?? edition;
  const path = post ? `${edition.path}/${post.slug}` : edition.path;
  const images = [{ url: `${path}/opengraph-image`, width: 1200, height: 630, alt: title }];

  return {
    title: { absolute: title.includes(site.name) ? title : `${title} | ${site.name}` },
    description,
    keywords: null,
    // The indexes are localized counterparts. Each article covers a distinct question.
    alternates: { canonical: path, languages: post ? undefined : blogLanguages },
    openGraph: {
      ...(post
        ? { type: "article", publishedTime: post.published, section: post.category, authors: [site.url] }
        : { type: "website" }),
      title,
      description,
      siteName: site.name,
      locale: edition.locale === "en" ? "en_US" : edition.locale.replace("-", "_"),
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function formatDate(published: string, locale = "en") {
  return new Date(published).toLocaleDateString(locale === "en" ? "en-GB" : locale, {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
