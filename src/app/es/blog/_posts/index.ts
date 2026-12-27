import type { PostContent } from "@/app/(main)/blog/_parts/parts";
import type { PostEs } from "@/lib/blog-es";
import { apartamentos } from "./apartamentos";
import { clinicas } from "./clinicas";
import { inmobiliarias } from "./inmobiliarias";
import { peluquerias } from "./peluquerias";
import { restaurantes } from "./restaurantes";

export const contents: Record<PostEs["slug"], PostContent> = {
  "reservas-por-whatsapp-restaurantes": restaurantes,
  "chatbot-whatsapp-para-clinicas": clinicas,
  "booksy-precio-alternativa-gratis-whatsapp": peluquerias,
  "ia-para-inmobiliarias-whatsapp": inmobiliarias,
  "ia-para-apartamentos-turisticos-whatsapp": apartamentos,
};
