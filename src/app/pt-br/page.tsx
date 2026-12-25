import { permanentRedirect } from "next/navigation";
import { blogPt } from "@/lib/blog-pt";

/** The Portuguese section is only the guides for now. */
export default function PortugueseHome() {
  permanentRedirect(blogPt.path);
}
