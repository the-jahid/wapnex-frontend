import { permanentRedirect } from "next/navigation";
import { blogMx } from "@/lib/blog-mx";

/** The section for Mexico is only the guides for now. */
export default function MexicanHome() {
  permanentRedirect(blogMx.path);
}
