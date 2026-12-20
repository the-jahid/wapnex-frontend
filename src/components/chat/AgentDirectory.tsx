"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  ChevronRight,
  Clock3,
  LayoutGrid,
  List,
  MessageSquareText,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Wrench,
} from "lucide-react";
import ConversationPager, { pageOf } from "@/components/conversations/ConversationPager";
import { SUPPORT_WHATSAPP_URL, WhatsAppGlyph } from "@/components/nav/supportWhatsApp";
import { PaneListSkeleton } from "@/components/ui/Skeleton";
import type { ApiChatAgent } from "@/lib/chatAgents";
import type { ApiPhoneNumber } from "@/lib/phoneNumbers";
import styles from "./AgentDirectory.module.css";

type DirectoryProps = {
  agents: ApiChatAgent[];
  numbers: ApiPhoneNumber[];
  loading: boolean;
  onCreate: () => void;
  onDelete: (id: string) => void;
};

export function isAgentLive({ agent }: ApiChatAgent) {
  return agent.status === "active" && Boolean(agent.phone_number_id);
}

export function phoneNumberLabel(phone: ApiPhoneNumber) {
  return [phone.label?.trim(), phone.phone_number?.trim()].filter(Boolean).join(" · ") || "Unnamed number";
}

function formatEdited(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "–"
    : date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
}

function WorkspaceSetup({ agents, onCreate }: Pick<DirectoryProps, "agents" | "onCreate">) {
  const firstAgent = agents[0];
  const steps = [
    {
      label: "Create a chat agent",
      done: Boolean(firstAgent),
      href: firstAgent && `/dashboard/chat/${firstAgent.id}`,
    },
    {
      label: "Link a WhatsApp number",
      done: agents.some((a) => a.agent.phone_number_id),
      href: "/dashboard/phone-numbers",
    },
    {
      label: "Attach a knowledge base",
      done: agents.some((a) => a.knowledge_base?.knowledge_base_ids?.length),
      href: "/dashboard/knowledge-base",
    },
    { label: "Connect a tool", done: agents.some((a) => a.tools?.tool_ids?.length), href: "/dashboard/tools" },
  ];
  const done = steps.filter((step) => step.done).length;
  return (
    <aside className={styles.setup} aria-label="Workspace setup">
      <div className={styles.landscape} aria-hidden="true" />
      <div className={styles.setupBody}>
        <div className={styles.progressHead}>
          <h2>Workspace setup</h2>
          <span>
            {done} of {steps.length}
          </span>
        </div>
        <progress aria-label="Workspace setup progress" max={steps.length} value={done} />
        {steps.map(({ label, done, href }) => {
          const row = (
            <>
              <span className={styles.check} data-done={done}>
                {done && <Check size={13} strokeWidth={3} />}
              </span>
              <span>{label}</span>
              <ChevronRight size={15} />
            </>
          );
          const action = done ? `${label}, completed` : label;
          return href ? (
            <Link key={label} href={href} aria-label={action}>
              {row}
            </Link>
          ) : (
            <button key={label} onClick={onCreate}>
              {row}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

const filters = ["All agents", "Live", "Paused"] as const;

export default function AgentDirectory({ agents, numbers, loading, onCreate, onDelete }: DirectoryProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All agents");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [grid, setGrid] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const byId = new Map(numbers.map((number) => [number.id, phoneNumberLabel(number)]));
  const liveCount = agents.filter(isAgentLive).length;
  const counts = [agents.length, liveCount, agents.length - liveCount];
  const search = query.toLowerCase().trim();
  const matches = agents.filter((agent) => {
    if (filter !== "All agents" && isAgentLive(agent) !== (filter === "Live")) return false;
    const phone = byId.get(agent.agent.phone_number_id ?? "") ?? "";
    return !search || `${agent.agent.name} ${phone}`.toLowerCase().includes(search);
  });
  const result = pageOf(matches, page);

  return (
    <section className={styles.directory} aria-label="Chat agents workspace">
      <header className={styles.header}>
        <div>
          <h1>Chat Agents</h1>
          <p>Manage the AI agents that reply to your WhatsApp customers.</p>
        </div>
        <div className={styles.actions}>
          <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.help}>
            <WhatsAppGlyph size={17} /> Need help?
          </a>
          <button aria-label="New chat agent" className={styles.create} onClick={onCreate}>
            <Plus size={18} /> Create agent
          </button>
        </div>
      </header>

      <div className={styles.columns}>
        <div className={styles.browser} ref={top}>
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label="Agent status">
              {filters.map((name, i) => (
                <button
                  key={name}
                  aria-pressed={filter === name}
                  onClick={() => {
                    setFilter(name);
                    setPage(1);
                  }}
                >
                  {name} <span>{loading ? "–" : counts[i]}</span>
                </button>
              ))}
            </div>
            <label className={styles.search}>
              <Search size={16} />
              <input
                type="search"
                aria-label="Search agents"
                placeholder="Search agents"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
            </label>
            <div className={styles.views} role="group" aria-label="Agent layout">
              <button title="List view" aria-label="List view" aria-pressed={!grid} onClick={() => setGrid(false)}>
                <List size={17} />
              </button>
              <button title="Grid view" aria-label="Grid view" aria-pressed={grid} onClick={() => setGrid(true)}>
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>
          {loading ? (
            <PaneListSkeleton rows={3} />
          ) : result.items.length ? (
            <div className={styles.list} data-grid={grid}>
              {result.items.map((agent) => {
                const phone = byId.get(agent.agent.phone_number_id ?? "");
                const live = isAgentLive(agent);
                const bases = agent.knowledge_base?.knowledge_base_ids?.length ?? 0;
                const tools = agent.tools?.tool_ids?.length ?? 0;
                return (
                  <article className={styles.card} key={agent.id}>
                    <div className={styles.identity}>
                      <span className={styles.avatar}>
                        <Bot size={25} strokeWidth={1.8} />
                      </span>
                      <div>
                        <h2 className="notranslate" title={agent.agent.name}>
                          {agent.agent.name}
                        </h2>
                        <p className="notranslate" title={phone}>
                          {phone || (agent.agent.phone_number_id ? "Linked number" : "No number linked")}
                        </p>
                      </div>
                      <span className={styles.status} data-live={live}>
                        {live ? "Live" : "Paused"}
                      </span>
                    </div>
                    <div className={styles.resources}>
                      <span>
                        <BookOpen size={16} /> {bases} {bases === 1 ? "knowledge base" : "knowledge bases"}
                      </span>
                      <span>
                        <Wrench size={15} /> {tools} {tools === 1 ? "tool" : "tools"}
                      </span>
                      {agent.order?.orders_on && (
                        <span>
                          <ShoppingBag size={15} /> Orders on
                        </span>
                      )}
                    </div>
                    <time dateTime={agent.updated_at} className={styles.edited}>
                      <Clock3 size={14} /> Edited {formatEdited(agent.updated_at)}
                    </time>
                    <div className={styles.controls}>
                      <Link
                        className={styles.manage}
                        href={`/dashboard/chat/${agent.id}`}
                        aria-label={`Manage ${agent.agent.name}`}
                      >
                        Manage <ChevronRight size={15} />
                      </Link>
                      <button
                        className={styles.remove}
                        aria-label={`Delete ${agent.agent.name}`}
                        title="Delete agent"
                        onClick={() => onDelete(agent.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.empty}>
              {agents.length ? <Search size={25} /> : <Bot size={30} />}
              <h2>{agents.length ? "No matching agents" : "Create your first chat agent"}</h2>
              {agents.length ? (
                <button
                  onClick={() => {
                    setQuery("");
                    setFilter("All agents");
                    setPage(1);
                  }}
                >
                  Clear filters
                </button>
              ) : (
                <button onClick={onCreate}>
                  Get started <ArrowUpRight size={16} />
                </button>
              )}
            </div>
          )}
          {result.totalPages > 1 && (
            <ConversationPager
              label="Agent pages"
              noun={["agent", "agents"]}
              page={result.page}
              total={matches.length}
              totalPages={result.totalPages}
              onPage={(next) => {
                setPage(next);
                top.current?.scrollIntoView({ block: "start" });
              }}
            />
          )}
        </div>

        {!loading && (
          <div className={styles.aside}>
            <WorkspaceSetup agents={agents} onCreate={onCreate} />
            <Link className={styles.inbox} href="/dashboard/conversations">
              <MessageSquareText size={19} /> View conversations <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
