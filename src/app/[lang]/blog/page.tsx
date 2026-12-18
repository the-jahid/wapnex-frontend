import { BlogIndex } from "@/app/blog/blog-index";
import { blogMetadata } from "@/app/blog/metadata";
import { getEdition } from "./edition";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">) {
  return blogMetadata(undefined, getEdition((await params).lang));
}

export default async function RegionalIndex({ params }: PageProps<"/[lang]/blog">) {
  return <BlogIndex edition={getEdition((await params).lang)} />;
}
