import { permanentRedirect } from "next/navigation";
import { blogEs } from "@/lib/blog-es";

/** The Spanish section is only the guides for now. */
export default function SpanishHome() {
  permanentRedirect(blogEs.path);
}
