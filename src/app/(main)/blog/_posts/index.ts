import type { Post } from "@/lib/blog";
import type { PostContent } from "../_parts/parts";
import { chatbotCost } from "./chatbot-cost";
import { chatgpt } from "./chatgpt";
import { clinics } from "./clinics";
import { ecommerce } from "./ecommerce";
import { education } from "./education";
import { groupBot } from "./group-bot";
import { realEstate } from "./real-estate";
import { restaurants } from "./restaurants";
import { takeOrders } from "./take-orders";
import { turnOffAi } from "./turn-off-ai";

export const contents: Record<Post["slug"], PostContent> = {
  "whatsapp-ai-receptionist-for-clinics": clinics,
  "whatsapp-ai-agent-for-real-estate": realEstate,
  "whatsapp-ordering-system-for-restaurants": restaurants,
  "whatsapp-ai-agent-for-ecommerce": ecommerce,
  "whatsapp-chatbot-for-schools-and-coaching": education,
  "take-orders-on-whatsapp": takeOrders,
  "turn-off-ai-in-whatsapp-business": turnOffAi,
  "whatsapp-chatbot-cost": chatbotCost,
  "chatgpt-on-whatsapp": chatgpt,
  "add-ai-bot-to-whatsapp-group": groupBot,
};
