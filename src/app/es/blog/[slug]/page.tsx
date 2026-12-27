import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPostPage, localPostMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogEs, findPostEs, postsEs } from "@/lib/blog-es";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return postsEs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/es/blog/[slug]">): Promise<Metadata> {
  return localPostMetadata(blogEs, findPostEs((await params).slug));
}

export default async function SpanishPostPage({ params }: PageProps<"/es/blog/[slug]">) {
  const post = findPostEs((await params).slug);
  if (!post) notFound();
  return <LocalPostPage blog={blogEs} posts={postsEs} post={post} content={contents[post.slug]} />;
}
