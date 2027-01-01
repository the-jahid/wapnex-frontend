import { Code, Link as LinkIcon, MessageSquareReply, QrCode, Send } from "lucide-react";
import Link from "next/link";
import { toolPath, type FreeTool } from "@/lib/free-tools";

const icons = { link: LinkIcon, button: Code, reply: MessageSquareReply, qr: QrCode, send: Send };

export function ToolCards({ tools, heading: Heading = "h2" }: { tools: readonly FreeTool[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="tool-cards">
      {tools.map((tool) => {
        const Icon = icons[tool.icon];
        return (
          <li key={tool.slug}>
            <span><Icon size={21} aria-hidden="true" /></span>
            <Heading><Link href={toolPath(tool)}>{tool.name}</Link></Heading>
            <p>{tool.intro}</p>
          </li>
        );
      })}
    </ul>
  );
}
