import type { ComponentProps, ReactNode } from "react";
import { CopyText } from "@/app/(main)/blog/_parts/copy-text";
import { Chat, TryFree } from "@/app/(main)/blog/_parts/parts";
import { esStart } from "@/lib/blog-es";

export { Note, Path, Steps, Table, type PostContent } from "@/app/(main)/blog/_parts/parts";

const copyLabels = { copy: "Copiar", copied: "Copiado", selected: "Seleccionado" };

/** A template to copy, with the button in Spanish. */
export function Copiar({ title, children }: { title: string; children: string }) {
  return <CopyText title={title} labels={copyLabels}>{children}</CopyText>;
}

/** A made-up WhatsApp conversation. `ai` lines are the agent's, marked (IA). */
export function Conversacion(props: Omit<ComponentProps<typeof Chat>, "aiTag">) {
  return <Chat {...props} aiTag=" (IA)" />;
}

/** The sign-up box inside an article, right after the set-up steps. */
export function PruebaGratis({ children }: { children: ReactNode }) {
  return <TryFree labels={esStart}>{children}</TryFree>;
}
