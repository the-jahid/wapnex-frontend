import { notFound } from "next/navigation";
import { findPost, posts } from "@/lib/blog";
import { blogImage } from "../social-image";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return blogImage(post);
}
