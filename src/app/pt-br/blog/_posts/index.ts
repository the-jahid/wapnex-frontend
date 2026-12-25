import type { PostContent } from "@/app/(main)/blog/_parts/parts";
import type { PostPt } from "@/lib/blog-pt";
import { academias } from "./academias";
import { advogados } from "./advogados";
import { delivery } from "./delivery";
import { dentistas } from "./dentistas";
import { estetica } from "./estetica";

export const contents: Record<PostPt["slug"], PostContent> = {
  "chatbot-whatsapp-para-advogados": advogados,
  "secretaria-virtual-ia-para-dentistas": dentistas,
  "ia-para-clinica-de-estetica-no-whatsapp": estetica,
  "pedidos-pelo-whatsapp-sem-taxa-do-ifood": delivery,
  "ia-no-whatsapp-para-academia": academias,
};
