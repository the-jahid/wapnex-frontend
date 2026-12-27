import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPostPage, localPostMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogPt, findPostPt, postsPt } from "@/lib/blog-pt";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return postsPt.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/pt-br/blog/[slug]">): Promise<Metadata> {
  return localPostMetadata(blogPt, findPostPt((await params).slug));
}

export default async function PortuguesePostPage({ params }: PageProps<"/pt-br/blog/[slug]">) {
  const post = findPostPt((await params).slug);
  if (!post) notFound();
  return <LocalPostPage blog={blogPt} posts={postsPt} post={post} content={contents[post.slug]} />;
}
