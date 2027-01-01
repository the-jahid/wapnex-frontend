import type { ComponentType } from "react";
import type { FreeTool } from "@/lib/free-tools";
import type { PostContent } from "../../blog/_parts/parts";
import { AutoReplyGenerator } from "../_tools/auto-reply-generator";
import { ButtonGenerator } from "../_tools/button-generator";
import { DirectMessage } from "../_tools/direct-message";
import { LinkGenerator } from "../_tools/link-generator";
import { QrGenerator } from "../_tools/qr-generator";
import { autoReply } from "./auto-reply";
import { button } from "./button";
import { direct } from "./direct";
import { link } from "./link";
import { qr } from "./qr";

/** The form at the top of each tool's page and the text under it. */
export const contents: Record<FreeTool["slug"], PostContent & { Tool: ComponentType }> = {
  "whatsapp-link-generator": { Tool: LinkGenerator, ...link },
  "whatsapp-chat-button-generator": { Tool: ButtonGenerator, ...button },
  "whatsapp-auto-reply-generator": { Tool: AutoReplyGenerator, ...autoReply },
  "whatsapp-qr-code-generator": { Tool: QrGenerator, ...qr },
  "whatsapp-direct-message": { Tool: DirectMessage, ...direct },
};
