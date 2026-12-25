import Image from "next/image";
import Link from "next/link";
import { blog, formatDate } from "@/lib/blog";

/** What a card shows. Posts in another language pass their own blog path and date locale. */
type Card = { slug: string; title: string; description: string; category: string; updated: string };

/**
 * On the blog index the first cards are large, two to a row, and the rest three to a row. As many
 * are large as leave the small ones filling whole rows. Under an article all are the same size.
 */
export function PostCards({ posts, heading: Heading = "h2", base = blog.path, locale }: {
  posts: readonly Card[];
  heading?: "h2" | "h3";
  base?: string;
  locale?: string;
}) {
  const index = Heading === "h2";
  const large = index ? [6, 4, 2][posts.length % 3] : 0;
  return (
    <div className="post-cards" data-index={index || undefined}>
      {posts.map((post, i) => (
        <article key={post.slug} data-large={i < large || undefined}>
          <Image
            src={`${base}/${post.slug}.jpg`}
            alt=""
            width={1600}
            height={840}
            sizes="(max-width: 767px) 92vw, (max-width: 1200px) 46vw, 590px"
            loading={index && i < 2 ? "eager" : "lazy"}
          />
          <div>
            <p className="post-meta"><b>{post.category}</b> <time dateTime={post.updated}>{formatDate(post.updated, locale)}</time></p>
            <Heading><Link href={`${base}/${post.slug}`}>{post.title}</Link></Heading>
            <p>{post.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
