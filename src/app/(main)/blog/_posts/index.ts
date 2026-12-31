import type { Post } from "@/lib/blog";
import type { PostContent } from "../_parts/parts";
import { aiAgentNotShowing } from "./ai-agent-not-showing";
import { appointmentBooking } from "./appointment-booking";
import { automateMessages } from "./automate-messages";
import { chatbotCost } from "./chatbot-cost";
import { chatgpt } from "./chatgpt";
import { clinics } from "./clinics";
import { ecommerce } from "./ecommerce";
import { education } from "./education";
import { groupBot } from "./group-bot";
import { leadGeneration } from "./lead-generation";
import { metaAgentPricing } from "./meta-agent-pricing";
import { multipleUsers } from "./multiple-users";
import { n8nAgent } from "./n8n-agent";
import { realEstate } from "./real-estate";
import { restaurants } from "./restaurants";
import { salons } from "./salons";
import { takeOrders } from "./take-orders";
import { tradesmen } from "./tradesmen";
import { turnOffAi } from "./turn-off-ai";
import { watiAlternative } from "./wati-alternative";

export const contents: Record<Post["slug"], PostContent> = {
  "meta-business-agent-pricing": metaAgentPricing,
  "whatsapp-appointment-booking": appointmentBooking,
  "ai-receptionist-for-salons": salons,
  "whatsapp-business-multiple-users": multipleUsers,
  "n8n-whatsapp-ai-agent": n8nAgent,
  "free-wati-alternative": watiAlternative,
  "whatsapp-business-ai-agent-not-showing": aiAgentNotShowing,
  "automate-whatsapp-business-messages-free": automateMessages,
  "whatsapp-lead-generation-ai": leadGeneration,
  "ai-receptionist-for-tradesmen": tradesmen,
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
