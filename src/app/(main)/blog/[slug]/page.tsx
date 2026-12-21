import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { blog, coverPath, findPost, formatDate, postPath, posts } from "@/lib/blog";
import { site } from "@/lib/site";
import { PostCards } from "../_parts/post-cards";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return { title: "Page not found", robots: { index: false }, alternates: null };
  const { title, description, published, updated, category, cover } = post;
  const images = [{ url: coverPath(post), width: 1600, height: 840, alt: cover }];
  return {
    title: { absolute: post.seoTitle },
    description,
    keywords: null,
    alternates: { canonical: postPath(post) },
    openGraph: {
      type: "article",
      url: postPath(post),
      siteName: site.name,
      title,
      description,
      locale: "en_US",
      publishedTime: published,
      modifiedTime: updated,
      authors: [site.url],
      section: category,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const { sections, faqs, sources } = contents[post.slug];
  const plainFaqs = faqs.flatMap(({ q, a }) => (typeof a === "string" ? [{ q, a }] : []));
  const at = posts.indexOf(post);
  const next = [1, 2, 3].map((step) => posts[(at + step) % posts.length]);
  const url = site.url + postPath(post);
  const publisher = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
  };

  return (
    <>
      <article className="post">
        <header className="wrap blog-head">
          <nav aria-label="Breadcrumb" className="post-crumbs">
            <Link href="/">{site.name}</Link> / <Link href={blog.path}>Blog</Link>
          </nav>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <b>{post.category}</b> <span>By the Wapnex team</span>{" "}
            <span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
          </p>
        </header>
        <Image
          className="post-cover"
          src={coverPath(post)}
          alt={post.cover}
          width={1600}
          height={840}
          sizes="(max-width: 1160px) 92vw, 1080px"
          loading="eager"
          fetchPriority="high"
        />
        <div className="post-body">
          <section className="post-answer" aria-labelledby="short-answer">
            <h2 id="short-answer">The short answer</h2>
            <p>{post.answer}</p>
          </section>
          <nav aria-label="On this page" className="post-jump">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            <a href="#questions">Questions and answers</a>
          </nav>
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id}>{title}</h2>
              {content}
            </section>
          ))}
          <section aria-labelledby="questions" className="post-faq">
            <h2 id="questions">Questions and answers</h2>
            {faqs.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </section>
          <section aria-labelledby="sources" className="post-sources">
            <h2 id="sources">Sources</h2>
            <p>Checked on {formatDate(post.updated)}.</p>
            <ul>{sources.map(({ title, url }) => <li key={url}><a href={url}>{title}</a></li>)}</ul>
          </section>
        </div>
      </article>
      <aside className="wrap post-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">{("cta" in post && post.cta) || "Make your own WhatsApp AI agent, 100% free"}</h2>
          <p>Link your number with a QR code. No Meta API key needed, no coding and no limit on replies.</p>
        </div>
        <GlowCta />
      </aside>
      <section className="wrap post-next" aria-labelledby="next-title">
        <h2 id="next-title">Keep reading</h2>
        <PostCards posts={next} heading="h3" />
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
            image: { "@type": "ImageObject", url: site.url + coverPath(post), width: 1600, height: 840 },
            datePublished: post.published,
            dateModified: post.updated,
            author: publisher,
            publisher,
            articleSection: post.category,
            citation: sources.map((source) => source.url),
            inLanguage: "en",
            isAccessibleForFree: true,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url },
              { "@type": "ListItem", position: 2, name: "Blog", item: site.url + blog.path },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
          // Only the answers written as plain text: one with a link in it has no text to give here.
          ...(plainFaqs.length ? [{
            "@type": "FAQPage",
            "@id": `${url}#questions`,
            url,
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
