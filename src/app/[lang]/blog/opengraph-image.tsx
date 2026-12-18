import { blogImage } from "@/app/blog/social-image";
import { getEdition } from "./edition";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  return blogImage(getEdition((await params).lang));
}
