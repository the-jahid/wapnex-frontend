import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AssistantArt } from "@/components/hero";
import { StructuredData } from "@/components/json-ld";
import { blogs, industryPosts, type Blog } from "@/lib/blog";
import { site } from "@/lib/site";
import { formatDate } from "./metadata";

export function BlogIndex({ edition }: { edition: Blog }) {
  const { posts, locale, path } = edition;
  const url = `${site.url}${path}`;

  return (
    <div className="wrap blog-index">
      <header>
        <p className="eyebrow">{edition.back}</p>
        <h1>{edition.title}</h1>
        <nav className="blog-languages" aria-label={edition.languages}>
          {Object.values(blogs).map((entry) => (
            <Link key={entry.locale} lang={entry.locale} hrefLang={entry.locale}
              href={entry.path} aria-current={entry.locale === locale ? "page" : undefined}>
              {entry.label}
            </Link>
          ))}
        </nav>
        {locale === "en" ? (
          <details className="blog-industries">
            <summary>Browse by industry</summary>
            <nav aria-label="Industry guides">
              {industryPosts.map(({ slug, category }) => (
                <Link key={slug} href={`${path}/${slug}`}>{category}</Link>
              ))}
            </nav>
          </details>
        ) : (
          <p className="blog-description">{edition.description}</p>
        )}
      </header>
      <div className="blog-list">
        {posts.map((post, index) => (
          <article key={post.slug}>
            <div>
              <p className="blog-meta">
                <span>{post.category}</span>
                <time dateTime={post.published}>{formatDate(post.published, locale)}</time>
              </p>
              <h2>
                <Link href={`${path}/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="blog-description">{post.description}</p>
              <span className="blog-read" aria-hidden="true">{edition.read} <ArrowRight size={18} /></span>
            </div>
            {index === 0 && <AssistantArt locale={locale} />}
          </article>
        ))}
      </div>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${url}#blog`,
        name: edition.title,
        description: edition.description,
        url,
        inLanguage: locale,
        isPartOf: { "@id": `${site.url}/#website` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${url}/${post.slug}#article`,
          url: `${url}/${post.slug}`,
          headline: post.title,
          inLanguage: locale,
          datePublished: post.published,
        })),
      }} />
    </div>
  );
}
