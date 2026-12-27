import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPostPage, localPostMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogMx, findPostMx, postsMx } from "@/lib/blog-mx";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return postsMx.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/es-mx/blog/[slug]">): Promise<Metadata> {
  return localPostMetadata(blogMx, findPostMx((await params).slug));
}

export default async function MexicanPostPage({ params }: PageProps<"/es-mx/blog/[slug]">) {
  const post = findPostMx((await params).slug);
  if (!post) notFound();
  return <LocalPostPage blog={blogMx} posts={postsMx} post={post} content={contents[post.slug]} />;
}
