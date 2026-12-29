import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { blog as englishBlog, formatDate } from "@/lib/blog";
import { localCoverPath, localPostPath, type LocalBlog, type LocalPost } from "@/lib/blog-local";
import { breadcrumbs, faqPage, organization, organizationRef } from "@/lib/schema";
import { site } from "@/lib/site";
import type { PostContent } from "./parts";
import { PostCards } from "./post-cards";

// The index and article pages of the blogs in other languages. Each blog brings its own words.

export function localIndexMetadata(blog: LocalBlog): Metadata {
  const { title, description, path } = blog;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    keywords: null,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title, description, locale: blog.ogLocale, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function localPostMetadata(blog: LocalBlog, post: LocalPost | undefined): Metadata {
  if (!post) return { title: blog.words.notFound, robots: { index: false }, alternates: null };
  const { title, description, published, updated, category, cover } = post;
  const images = [{ url: localCoverPath(blog, post), width: 1600, height: 840, alt: cover }];
  return {
    title: { absolute: post.seoTitle },
    description,
    keywords: null,
    alternates: { canonical: localPostPath(blog, post) },
    openGraph: {
      type: "article",
      url: localPostPath(blog, post),
      siteName: site.name,
      title,
      description,
      locale: blog.ogLocale,
      publishedTime: published,
      modifiedTime: updated,
      authors: [site.url],
      section: category,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** `faq` answers questions about Wapnex in that country, under the guides. `children` gives its sources. */
export function LocalBlogIndex({ blog, posts, faq, children }: {
  blog: LocalBlog;
  posts: readonly LocalPost[];
  faq?: { title: string; items: readonly { q: string; a: string }[] };
  children?: ReactNode;
}) {
  const url = site.url + blog.path;
  return (
    <div className="wrap">
      <header className="blog-head">
        <p className="eyebrow">{blog.words.eyebrow}</p>
        <h1>{blog.title}</h1>
        <p className="intro">{blog.words.intro}</p>
        <p className="post-crumbs blog-other-language">
          <Link href={englishBlog.path} hrefLang="en">{blog.words.inEnglish}</Link>
        </p>
      </header>
      <PostCards posts={posts} base={blog.path} locale={blog.lang} />
      {faq && (
        <div className="post-body">
          <section aria-labelledby={blog.words.faq.id} className="post-faq">
            <h2 id={blog.words.faq.id}>{faq.title}</h2>
            {faq.items.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
            {children}
          </section>
          <StructuredData data={{ "@context": "https://schema.org", ...faqPage(`${url}#${blog.words.faq.id}`, faq.items, blog.lang) }} />
        </div>
      )}
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: blog.title,
        description: blog.description,
        inLanguage: blog.lang,
        publisher: organization,
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${site.url}${localPostPath(blog, post)}#article`,
          url: site.url + localPostPath(blog, post),
          headline: post.title,
          image: site.url + localCoverPath(blog, post),
          datePublished: post.published,
          dateModified: post.updated,
          inLanguage: blog.lang,
        })),
      }} />
    </div>
  );
}

export function LocalPostPage({ blog, posts, post, content }: {
  blog: LocalBlog;
  posts: readonly LocalPost[];
  post: LocalPost;
  content: PostContent;
}) {
  const { words } = blog;
  const { sections, faqs, sources } = content;
  const plainFaqs = faqs.flatMap(({ q, a }) => (typeof a === "string" ? [{ q, a }] : []));
  const at = posts.indexOf(post);
  const next = [1, 2, 3].map((step) => posts[(at + step) % posts.length]);
  const updated = formatDate(post.updated, blog.lang);
  const url = site.url + localPostPath(blog, post);

  return (
    <>
      <article className="post">
        <header className="wrap blog-head">
          <nav aria-label={words.breadcrumb} className="post-crumbs">
            <Link href={blog.home}>{site.name}</Link> / <Link href={blog.path}>{words.guides}</Link>
          </nav>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <b>{post.category}</b> <span>{words.byline}</span>{" "}
            <span>{words.updated} <time dateTime={post.updated}>{updated}</time></span>
          </p>
        </header>
        <Image
          className="post-cover"
          src={localCoverPath(blog, post)}
          alt={post.cover}
          width={1600}
          height={840}
          sizes="(max-width: 1160px) 92vw, 1080px"
          loading="eager"
          fetchPriority="high"
        />
        <div className="post-body">
          <section className="post-answer" aria-labelledby={words.answer.id}>
            <h2 id={words.answer.id}>{words.answer.title}</h2>
            <p>{post.answer}</p>
          </section>
          <nav aria-label={words.onThisPage} className="post-jump">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            <a href={`#${words.faq.id}`}>{words.faq.title}</a>
          </nav>
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id}>{title}</h2>
              {content}
            </section>
          ))}
          <section aria-labelledby={words.faq.id} className="post-faq">
            <h2 id={words.faq.id}>{words.faq.title}</h2>
            {faqs.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </section>
          <section aria-labelledby={words.sources.id} className="post-sources">
            <h2 id={words.sources.id}>{words.sources.title}</h2>
            <p>{words.checked} {updated}.</p>
            <ul>{sources.map(({ title, url }) => <li key={url}><a href={url}>{title}</a></li>)}</ul>
          </section>
        </div>
      </article>
      <aside className="wrap post-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">{post.cta}</h2>
          <p>{words.cta}</p>
        </div>
        <GlowCta labels={blog.start} />
      </aside>
      <section className="wrap post-next" aria-labelledby="next-title">
        <h2 id="next-title">{words.next}</h2>
        <PostCards posts={next} heading="h3" base={blog.path} locale={blog.lang} />
      </section>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            isPartOf: { "@type": "Blog", "@id": `${site.url}${blog.path}#blog`, name: blog.title, url: site.url + blog.path },
            headline: post.title,
            description: post.description,
            abstract: post.answer,
            image: { "@type": "ImageObject", url: site.url + localCoverPath(blog, post), width: 1600, height: 840 },
            datePublished: post.published,
            dateModified: post.updated,
            author: organization,
            publisher: organizationRef,
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            citation: sources.map((source) => source.url),
            inLanguage: blog.lang,
            isAccessibleForFree: true,
          },
          breadcrumbs([site.name, site.url + blog.home], [words.guides, site.url + blog.path], [post.title, url]),
          // Only the answers written as plain text: one with a link in it has no text to give here.
          ...(plainFaqs.length ? [{
            "@type": "FAQPage",
            "@id": `${url}#${words.faq.id}`,
            url,
            inLanguage: blog.lang,
            isPartOf: { "@id": `${url}#article` },
            mainEntity: plainFaqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }] : []),
        ],
      }} />
    </>
  );
}
