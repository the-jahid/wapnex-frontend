import { blogImage } from "@/app/blog/social-image";
import { getArticle } from "../edition";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  return blogImage(getArticle(await params).post);
}
