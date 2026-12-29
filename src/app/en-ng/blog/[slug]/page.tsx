import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPostPage, localPostMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogNg, findPostNg, postsNg } from "@/lib/blog-ng";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return postsNg.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/en-ng/blog/[slug]">): Promise<Metadata> {
  return localPostMetadata(blogNg, findPostNg((await params).slug));
}

export default async function NigerianPostPage({ params }: PageProps<"/en-ng/blog/[slug]">) {
  const post = findPostNg((await params).slug);
  if (!post) notFound();
  return <LocalPostPage blog={blogNg} posts={postsNg} post={post} content={contents[post.slug]} />;
}
