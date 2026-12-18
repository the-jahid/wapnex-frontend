import { ImageResponse } from "next/og";
import { MetadataLogo } from "@/components/metadata-logo";
import { blog, type Blog, type Post } from "@/lib/blog";
import { site } from "@/lib/site";

export function blogImage(post?: Post | Blog) {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", padding: 70, display: "flex", flexDirection: "column",
        justifyContent: "space-between", color: "#102b24",
        background: "linear-gradient(135deg, #ffffff 10%, #d1fae5 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 42, fontWeight: 700 }}>
          <MetadataLogo size={64} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 32, color: "#047857" }}>{post && "category" in post ? post.category : "Blog"}</div>
          <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: -2, fontWeight: 700 }}>
            {post?.title ?? blog.title}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
