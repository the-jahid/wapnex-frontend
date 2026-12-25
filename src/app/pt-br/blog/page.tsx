import type { Metadata } from "next";
import Link from "next/link";
import { PostCards } from "@/app/(main)/blog/_parts/post-cards";
import { StructuredData } from "@/components/json-ld";
import { blog } from "@/lib/blog";
import { blogPt, coverPathPt, postPathPt, postsPt } from "@/lib/blog-pt";
import { site } from "@/lib/site";

const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: blogPt.title }];

export const metadata: Metadata = {
  title: blogPt.title,
  description: blogPt.description,
  keywords: null,
  alternates: { canonical: blogPt.path },
  openGraph: { type: "website", url: blogPt.path, siteName: site.name, title: blogPt.title, description: blogPt.description, locale: blogPt.ogLocale, images },
  twitter: { card: "summary_large_image", title: blogPt.title, description: blogPt.description, images },
};

export default function PortugueseBlogPage() {
  const url = site.url + blogPt.path;
  return (
    <div className="wrap">
      <header className="blog-head">
        <p className="eyebrow">Blog do Wapnex</p>
        <h1>{blogPt.title}</h1>
        <p className="intro">
          Cada guia começa com a resposta curta. Depois vêm os passos, os modelos de mensagem e as fontes.
        </p>
        <p className="post-crumbs blog-other-language">
          <Link href={blog.path} hrefLang="en">Read our guides in English</Link>
        </p>
      </header>
      <PostCards posts={postsPt} base={blogPt.path} locale={blogPt.lang} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: blogPt.title,
        description: blogPt.description,
        inLanguage: blogPt.lang,
        publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
        blogPost: postsPt.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${site.url}${postPathPt(post)}#article`,
          url: site.url + postPathPt(post),
          headline: post.title,
          image: site.url + coverPathPt(post),
          datePublished: post.published,
          dateModified: post.updated,
          inLanguage: blogPt.lang,
        })),
      }} />
    </div>
  );
}
