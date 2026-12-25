"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

const english = { copy: "Copy", copied: "Copied", selected: "Selected" };

/** A template to paste elsewhere. Without clipboard access the button selects the text instead. */
export function CopyText({ title, children, labels = english }: { title: string; children: string; labels?: typeof english }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [state, setState] = useState<keyof typeof english>("copy");
  const label = labels[state];

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setState("copied");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setState("selected");
    }
  }

  return (
    <div className="post-copy">
      <div>
        <h3>{title}</h3>
        <button type="button" onClick={copy} onBlur={() => setState("copy")} aria-live="polite">
          {state === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} {label}
        </button>
      </div>
      <p ref={text}>{children}</p>
    </div>
  );
}
