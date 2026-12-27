import { LocalBlogIndex, localIndexMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogPt, postsPt } from "@/lib/blog-pt";

export const metadata = localIndexMetadata(blogPt);

export default function PortugueseBlogPage() {
  return <LocalBlogIndex blog={blogPt} posts={postsPt} />;
}
