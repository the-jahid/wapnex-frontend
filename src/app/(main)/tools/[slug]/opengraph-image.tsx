import { socialImage } from "@/components/social-image";
import { findTool, toolsIndex } from "@/lib/free-tools";

export const alt = "A free WhatsApp tool from Wapnex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const tool = findTool((await params).slug);
  return socialImage({
    title: tool ? tool.name.replace(/^WhatsApp/, "Free WhatsApp") : toolsIndex.title,
    line: "100% free · No sign-up",
    foot: tool?.use ?? toolsIndex.description,
  });
}
