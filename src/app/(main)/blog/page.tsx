import type { Metadata } from "next";
import { StructuredData } from "@/components/json-ld";
import Link from "next/link";
import { blog, coverPath, postPath, posts } from "@/lib/blog";
import { blogEs } from "@/lib/blog-es";
import { blogMx } from "@/lib/blog-mx";
import { blogNg } from "@/lib/blog-ng";
import { blogPt } from "@/lib/blog-pt";
import { organization } from "@/lib/schema";
import { site } from "@/lib/site";
import { PostCards } from "./_parts/post-cards";

const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: blog.title }];

export const metadata: Metadata = {
  title: blog.title,
  description: blog.description,
  keywords: null,
  alternates: { canonical: blog.path },
  openGraph: { type: "website", url: blog.path, siteName: site.name, title: blog.title, description: blog.description, locale: "en_US", images },
  twitter: { card: "summary_large_image", title: blog.title, description: blog.description, images },
};

export default function BlogPage() {
  const url = site.url + blog.path;
  return (
    <div className="wrap">
      <header className="blog-head">
        <p className="eyebrow">Wapnex blog</p>
        <h1>{blog.title}</h1>
        <p className="intro">Every guide starts with the short answer. The steps, prices and sources follow.</p>
        <p className="post-crumbs blog-other-language">
          <Link href={blogNg.path} hrefLang="en-NG">Guides for businesses in Nigeria</Link>
          {" · "}
          <Link href={blogMx.path} hrefLang="es-MX">Guías en español para negocios en México</Link>
          {" · "}
          <Link href={blogEs.path} hrefLang="es-ES">Guías en español para negocios en España</Link>
          {" · "}
          <Link href={blogPt.path} hrefLang="pt-BR">Guias em português para negócios no Brasil</Link>
        </p>
      </header>
      <PostCards posts={posts} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: blog.title,
        description: blog.description,
        inLanguage: "en",
        publisher: organization,
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${site.url}${postPath(post)}#article`,
          url: site.url + postPath(post),
          headline: post.title,
          image: site.url + coverPath(post),
          datePublished: post.published,
          dateModified: post.updated,
        })),
      }} />
    </div>
  );
}
