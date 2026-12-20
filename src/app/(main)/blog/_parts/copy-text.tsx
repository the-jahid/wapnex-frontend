"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

/** A template to paste elsewhere. Without clipboard access the button selects the text instead. */
export function CopyText({ title, children }: { title: string; children: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setLabel("Copied");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setLabel("Selected");
    }
  }

  return (
    <div className="post-copy">
      <div>
        <h3>{title}</h3>
        <button type="button" onClick={copy} onBlur={() => setLabel("Copy")} aria-live="polite">
          {label === "Copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} {label}
        </button>
      </div>
      <p ref={text}>{children}</p>
    </div>
  );
}
