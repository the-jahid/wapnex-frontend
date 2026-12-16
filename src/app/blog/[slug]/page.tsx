import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/json-ld";
import { findPost, posts, type Post } from "@/lib/blog";
import { site } from "@/lib/site";
import { comparison } from "../_articles/comparison";
import { ecommerce } from "../_articles/ecommerce";
import { messages } from "../_articles/messages";
import { setup } from "../_articles/setup";
import { training } from "../_articles/training";
import { blogMetadata, formatDate } from "../metadata";

const articles = {
  "free-whatsapp-ai-chatbot-without-api": setup,
  "whatsapp-business-auto-reply-messages": messages,
  "wapnex-vs-whatsapp-business-app-and-api": comparison,
  "train-whatsapp-chatbot-on-business-faqs": training,
  "whatsapp-chatbot-for-ecommerce": ecommerce,
} satisfies Record<Post["slug"], { id: string; title: string; content: React.ReactNode }[]>;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) return { title: "Guide not found", robots: { index: false }, alternates: null };
  return blogMetadata(post);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const sections = articles[post.slug];
  const url = `${site.url}/blog/${post.slug}`;
  const publisher = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.svg`,
  };

  return (
    <article className="blog-post">
      <header>
        <div className="wrap">
          <Link href="/blog" className="blog-back"><ArrowLeft size={17} aria-hidden /> Wapnex blog</Link>
          <h1>{post.title}</h1>
          <p className="blog-intro">{post.intro}</p>
          <p className="blog-meta">
            <span>By <Link href="/">{site.name}</Link></span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span>{post.category}</span>
          </p>
        </div>
      </header>
      <div className="wrap blog-columns">
        <nav aria-label="On this page">
          <p className="eyebrow">On this page</p>
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="blog-body">
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id}>{title}</h2>
              {content}
            </section>
          ))}
          <div className="blog-next">
            <Link href="/blog"><ArrowLeft size={17} aria-hidden /> All guides</Link>
            <Link href="/#use-cases">Try the Wapnex demo <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
      </div>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            isPartOf: { "@type": "Blog", "@id": `${site.url}/blog#blog`, url: `${site.url}/blog` },
            headline: post.title,
            description: post.description,
            image: `${url}/opengraph-image`,
            datePublished: post.published,
            author: publisher,
            publisher,
            articleSection: post.category,
            about: { "@type": "SoftwareApplication", "@id": `${site.url}/#software`, name: site.name },
            inLanguage: "en",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
    </article>
  );
}
