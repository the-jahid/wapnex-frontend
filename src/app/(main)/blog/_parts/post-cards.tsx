import Image from "next/image";
import Link from "next/link";
import { coverPath, formatDate, postPath, type Post } from "@/lib/blog";

/** On the blog index the first two cards are large; under an article all are the same size. */
export function PostCards({ posts, heading: Heading = "h2" }: { posts: readonly Post[]; heading?: "h2" | "h3" }) {
  const index = Heading === "h2";
  return (
    <div className="post-cards" data-index={index || undefined}>
      {posts.map((post, i) => (
        <article key={post.slug}>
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
