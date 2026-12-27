import { Info } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { StartLink, type StartLabels } from "@/components/account-actions";

export type PostContent = {
  sections: { id: string; title: string; content: ReactNode }[];
  faqs: { q: string; a: ReactNode }[];
  sources: { title: string; url: string }[];
};

/** A menu path the way an app shows it: Tools > Meta Business Agent. */
export function Path({ children }: { children: string }) {
  return (
    <span className="post-path">
      {children.split(" > ").map((label, i) => (
        <Fragment key={label}>{i > 0 && " > "}<b>{label}</b></Fragment>
      ))}
    </span>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="post-steps">{children}</ol>;
}

/** The sign-up button inside an article, right after the steps a reader can now follow. */
export function TryFree({ children, labels }: { children: ReactNode; labels?: StartLabels }) {
  return (
    <aside className="post-try">
      <p>{children}</p>
      <StartLink labels={labels} />
    </aside>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="post-note">
      <Info size={20} aria-hidden="true" />
      <p><strong>{title}</strong> {children}</p>
    </aside>
  );
}

/** The first cell of each row names it. `ours` tints the last column, where Wapnex stands. */
export function Table({ caption, head, rows, ours = false }: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  ours?: boolean;
}) {
  return (
    <div className="post-table" role="region" aria-label={caption} tabIndex={0} data-wide={head.length > 3 || undefined}>
      <table data-ours={ours || undefined}>
        <caption><span>{caption}</span></caption>
        <thead>
          <tr>{head.map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], i) => (
            <tr key={i}>
              <th scope="row">{name}</th>
              {cells.map((cell, j) => <td key={j} data-label={head[j + 1]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A made-up WhatsApp conversation. `ai` lines are the agent's, marked with `aiTag`. */
export function Chat({ label, lines, aiTag = " (AI)" }: {
  label: string;
  lines: { who: string; text: string; ai?: boolean }[];
  aiTag?: string;
}) {
  return (
    <figure className="post-chat">
      <figcaption>{label}</figcaption>
      <ol>
        {lines.map(({ who, text, ai }, i) => (
          <li key={i} data-ai={ai || undefined}>
            <b>{who}{ai && aiTag}:</b> <span>{text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
