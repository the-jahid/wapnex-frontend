import { LocalBlogIndex, localIndexMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogMx, postsMx } from "@/lib/blog-mx";

export const metadata = localIndexMetadata(blogMx);

export default function MexicanBlogPage() {
  return <LocalBlogIndex blog={blogMx} posts={postsMx} />;
}
