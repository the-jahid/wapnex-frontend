import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AssistantArt } from "@/components/hero";
import { StructuredData } from "@/components/json-ld";
import { blog, industryPosts, posts } from "@/lib/blog";
import { site } from "@/lib/site";
import { blogMetadata, formatDate } from "./metadata";

export const metadata = blogMetadata();

export default function BlogPage() {
  const url = `${site.url}/blog`;

  return (
    <div className="wrap blog-index">
      <header>
        <p className="eyebrow">Wapnex blog</p>
        <h1>{blog.title}</h1>
        <details className="blog-industries">
          <summary>Browse by industry</summary>
          <nav aria-label="Industry guides">
            {industryPosts.map(({ slug, category }) => (
              <Link key={slug} href={`/blog/${slug}`}>{category}</Link>
            ))}
          </nav>
        </details>
      </header>
      <div className="blog-list">
        {posts.map((post, index) => (
          <article key={post.slug}>
            <div>
              <p className="blog-meta">
                <span>{post.category}</span>
                <time dateTime={post.published}>{formatDate(post.published)}</time>
              </p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="blog-description">{post.description}</p>
              <span className="blog-read" aria-hidden="true">Read guide <ArrowRight size={18} /></span>
            </div>
            {index === 0 && <AssistantArt />}
          </article>
        ))}
      </div>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${url}#blog`,
        name: blog.title,
        description: blog.description,
        url,
        inLanguage: "en",
        isPartOf: { "@id": `${site.url}/#website` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${url}/${post.slug}#article`,
          url: `${url}/${post.slug}`,
          headline: post.title,
          datePublished: post.published,
        })),
      }} />
    </div>
  );
}
