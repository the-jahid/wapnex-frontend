import { LocalBlogIndex, localIndexMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogEs, postsEs } from "@/lib/blog-es";

export const metadata = localIndexMetadata(blogEs);

export default function SpanishBlogPage() {
  return <LocalBlogIndex blog={blogEs} posts={postsEs} />;
}
