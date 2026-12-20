import type { Post } from "@/lib/blog";
import type { PostContent } from "../_parts/parts";
import { chatbotCost } from "./chatbot-cost";
import { chatgpt } from "./chatgpt";
import { groupBot } from "./group-bot";
import { takeOrders } from "./take-orders";
import { turnOffAi } from "./turn-off-ai";

export const contents: Record<Post["slug"], PostContent> = {
  "take-orders-on-whatsapp": takeOrders,
  "turn-off-ai-in-whatsapp-business": turnOffAi,
  "whatsapp-chatbot-cost": chatbotCost,
  "chatgpt-on-whatsapp": chatgpt,
  "add-ai-bot-to-whatsapp-group": groupBot,
};
