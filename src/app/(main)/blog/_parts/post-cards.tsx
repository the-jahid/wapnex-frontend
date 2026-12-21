import Image from "next/image";
import Link from "next/link";
import { coverPath, formatDate, postPath, type Post } from "@/lib/blog";

/**
 * On the blog index the first cards are large, two to a row, and the rest three to a row. As many
 * are large as leave the small ones filling whole rows. Under an article all are the same size.
 */
export function PostCards({ posts, heading: Heading = "h2" }: { posts: readonly Post[]; heading?: "h2" | "h3" }) {
  const index = Heading === "h2";
  const large = index ? [6, 4, 2][posts.length % 3] : 0;
  return (
    <div className="post-cards" data-index={index || undefined}>
      {posts.map((post, i) => (
        <article key={post.slug} data-large={i < large || undefined}>
          <Image
            src={coverPath(post)}
            alt=""
            width={1600}
            height={840}
            sizes="(max-width: 767px) 92vw, (max-width: 1200px) 46vw, 590px"
            loading={index && i < 2 ? "eager" : "lazy"}
          />
          <div>
            <p className="post-meta"><b>{post.category}</b> <time dateTime={post.updated}>{formatDate(post.updated)}</time></p>
            <Heading><Link href={postPath(post)}>{post.title}</Link></Heading>
            <p>{post.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
