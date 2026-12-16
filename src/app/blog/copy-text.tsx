"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

export function CopyText({ children }: { children: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setLabel("Copied");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setLabel("Copy manually");
    }
  }

  return (
    <div className="blog-example">
      <p ref={text}>{children}</p>
      <button type="button" onClick={copy} onBlur={() => setLabel("Copy")} aria-live="polite">
        {label === "Copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {label}
      </button>
    </div>
  );
}
