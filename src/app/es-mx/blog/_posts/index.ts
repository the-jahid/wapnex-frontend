import type { PostContent } from "@/app/(main)/blog/_parts/parts";
import type { PostMx } from "@/lib/blog-mx";
import { belleza } from "./belleza";
import { consultorios } from "./consultorios";
import { restaurantes } from "./restaurantes";
import { talleres } from "./talleres";
import { tiendas } from "./tiendas";

export const contents: Record<PostMx["slug"], PostContent> = {
  "cuanto-cobra-uber-eats-rappi-didi-food-restaurantes": restaurantes,
  "como-vender-por-whatsapp-con-ia": tiendas,
  "recordatorio-de-citas-por-whatsapp-consultorios": consultorios,
  "mensajes-y-politicas-para-citas-de-unas": belleza,
  "cotizacion-taller-mecanico-whatsapp": talleres,
};
