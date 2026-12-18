import { blogs } from "@/lib/blog";
import { BlogIndex } from "./blog-index";
import { blogMetadata } from "./metadata";

export const metadata = blogMetadata();

export default function BlogPage() {
  return <BlogIndex edition={blogs.en} />;
}
