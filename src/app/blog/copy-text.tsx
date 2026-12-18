"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

const buttons = {
  en: { copy: "Copy", copied: "Copied", manual: "Copy manually" },
  it: { copy: "Copia", copied: "Copiato", manual: "Copia manualmente" },
  "pt-br": { copy: "Copiar", copied: "Copiado", manual: "Copie manualmente" },
};

export function CopyText({ children, lang = "en" }: { children: string; lang?: keyof typeof buttons }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [label, setLabel] = useState<keyof typeof buttons.en>("copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setLabel("copied");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setLabel("manual");
    }
  }

  return (
    <div className="blog-example">
      <p ref={text}>{children}</p>
      <button type="button" onClick={copy} onBlur={() => setLabel("copy")} aria-live="polite">
        {label === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {buttons[lang][label]}
      </button>
    </div>
  );
}
