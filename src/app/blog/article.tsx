import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { StructuredData } from "@/components/json-ld";
import { blogs, type Blog, type Post } from "@/lib/blog";
import { site } from "@/lib/site";
import { formatDate } from "./metadata";

export type Section = { id: string; title: string; content: React.ReactNode };

export function BlogArticle({ post, sections, edition = blogs.en }: {
  post: Post;
  sections: Section[];
  edition?: Blog;
}) {
  const index = `${site.url}${edition.path}`;
  const url = `${index}/${post.slug}`;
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
          <Link href={edition.path} className="blog-back"><ArrowLeft size={17} aria-hidden /> {edition.back}</Link>
          <h1>{post.title}</h1>
          <p className="blog-intro">{post.intro}</p>
          <p className="blog-meta">
            <span>{edition.by} <Link href="/">{site.name}</Link></span>
            <time dateTime={post.published}>{formatDate(post.published, edition.locale)}</time>
            <span>{post.category}</span>
          </p>
        </div>
      </header>
      <div className="wrap blog-columns">
        <nav aria-label={edition.contents}>
          <p className="eyebrow">{edition.contents}</p>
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
          {"related" in edition && (
            <section className="blog-related">
              <h2>{edition.related}</h2>
              <ul>
                {edition.posts.filter(({ slug }) => slug !== post.slug).map(({ title, slug }) => (
                  <li key={slug}><Link href={`${edition.path}/${slug}`}>{title}</Link></li>
                ))}
              </ul>
            </section>
          )}
          <div className="blog-next">
            <Link href={edition.path}><ArrowLeft size={17} aria-hidden /> {edition.guides}</Link>
            <Link href={edition.locale === "en" ? "/#use-cases" : site.signupUrl}>{edition.action} <ArrowRight size={17} aria-hidden /></Link>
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
            isPartOf: { "@type": "Blog", "@id": `${index}#blog`, url: index },
            headline: post.title,
            description: post.description,
            abstract: post.intro,
            image: `${url}/opengraph-image`,
            datePublished: post.published,
            author: publisher,
            publisher,
            articleSection: post.category,
            about: { "@type": "SoftwareApplication", "@id": `${site.url}/#software`, name: site.name },
            inLanguage: edition.locale,
            isAccessibleForFree: true,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url },
              { "@type": "ListItem", position: 2, name: edition.back, item: index },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
    </article>
  );
}
