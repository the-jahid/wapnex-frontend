"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAuth } from "@clerk/nextjs";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  ChevronDown,
  ExternalLink,
  Eye,
  Loader2,
  Smartphone,
  MessageSquareText,
  Pencil,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { DashboardSidebar } from "@/components/nav/DashboardSidebar";
import { WhatsAppGlyph } from "@/components/nav/supportWhatsApp";
import { getChatConversation, type ApiChatConversation } from "@/lib/chatConversations";
import {
  getFollowUps,
  importPhoneChats,
  reviewFollowUps,
  type PhoneImport,
  saveFollowUps,
  sendFollowUpDraft,
  type FollowUpResult,
  type FollowUpState,
  type FollowUpStatus,
} from "@/lib/followUps";
import { useCachedState } from "@/lib/pageCache";
import { listPhoneNumbers, type ApiPhoneNumber } from "@/lib/phoneNumbers";
import styles from "./FollowUpsPage.module.css";

const DEFAULT_INTERVAL = "12";
const MAX_PROMPT = 8000;
const MAX_MESSAGE = 4096;
const intervalPresets = [6, 12, 24, 48];
const examples = [
  { label: "Product inquiries", prompt: "Follow up with customers who asked about a product but did not order, once 24 hours have passed since our last reply. Ask if they still need help choosing and keep it to one or two friendly sentences." },
  { label: "Appointments", prompt: "Follow up on appointment requests that were not confirmed after 12 hours. Thank the customer and ask which day and time works best for them." },
  { label: "Order reminders", prompt: "Follow up on orders still waiting for a pickup or delivery choice after 24 hours. Ask which option the customer prefers. Do not follow up on orders that are already confirmed." },
  { label: "Quiet chats", prompt: "If a customer stopped replying in the middle of a conversation more than 48 hours ago, send one short, polite check-in that refers to what they asked about. Skip chats that ended with a thank-you or goodbye." },
];
const statusLabels: Record<FollowUpStatus, string> = { draft: "Draft", sent: "Sent", skipped: "Skipped", failed: "Failed", sending: "Sending" };
const filters: { value?: FollowUpStatus; label: string }[] = [
  { label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "sent", label: "Sent" },
  { value: "skipped", label: "Skipped" },
  { value: "failed", label: "Failed" },
];

function contactName(result: Pick<FollowUpResult, "peer_name" | "peer_phone">) {
  return result.peer_name || result.peer_phone || "WhatsApp contact";
}

function initials(name: string) {
  return name.replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase() || "#";
}

function formatTime(value: string) {
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function relativeTime(value: string) {
  const minutes = Math.round((new Date(value).getTime() - Date.now()) / 60_000);
  const format = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (Math.abs(minutes) < 60) return format.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 48) return format.format(hours, "hour");
  return format.format(Math.round(hours / 24), "day");
}

function bubbleTime(value: string) {
  return new Date(value).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function errorText(reason: unknown) {
  return reason instanceof Error ? reason.message : "Could not load follow-ups.";
}

export default function FollowUpsPage() {
  const { getToken, isSignedIn } = useAuth();
  const [phoneNumbers, setPhoneNumbers, hasPhoneNumbers] = useCachedState<ApiPhoneNumber[]>("phone-numbers:chat", []);
  const [numberId, setNumberId] = useState("");
  const [state, setState] = useState<FollowUpState | null>(null);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<FollowUpStatus | undefined>();
  const [prompt, setPrompt] = useState("");
  const [interval, setIntervalHours] = useState(DEFAULT_INTERVAL);
  const [customInterval, setCustomInterval] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [thread, setThread] = useState<{ id: string; data?: ApiChatConversation; error?: string } | null>(null);
  const [notice, setNotice] = useState<{ text: string; error?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<{ id: string; text: string } | null>(null);
  const [numberError, setNumberError] = useState(false);
  const [numberReload, setNumberReload] = useState(0);
  const [settingsReload, setSettingsReload] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const numbers = phoneNumbers.filter((item) => item.phone_number);
  const number = numbers.find((item) => item.id === numberId);
  const selectedNumberId = number?.id;
  // The chat opens in a side drawer only when the owner clicks a row.
  const result = selectedId ? state?.results.find((item) => item.conversation_id === selectedId) : undefined;
  const resultId = result?.conversation_id;
  const phoneResult = result?.source === "phone";
  const config = state?.config;
  const reviewing = Boolean(config?.running || config?.queued);
  const phoneImport = state?.phone_import;
  const importing = phoneImport?.state === "waiting" || phoneImport?.state === "receiving";
  const hours = Number(interval);
  const valid = Boolean(prompt.trim()) && Number.isInteger(hours) && hours >= 1 && hours <= 8760;
  const dirty = !config || prompt.trim() !== config.prompt || hours !== config.interval_hours || enabled !== config.enabled;
  const listed = state?.filtered_total ?? state?.total ?? 0;
  const pages = state ? Math.max(1, Math.ceil(listed / state.page_size)) : 1;
  const failed = (state?.counts.failed ?? 0) + (state?.counts.sending ?? 0);
  const showCustom = customInterval || !intervalPresets.includes(hours);
  const editing = draft && draft.id === resultId ? draft : null;

  // Pick the first linked number once the list arrives so the page never opens empty.
  useEffect(() => {
    if (!isSignedIn) return;
    let current = true;
    void listPhoneNumbers(getToken).then((rows) => {
      if (!current) return;
      setPhoneNumbers(rows);
      setNumberId((selected) => {
        const linked = rows.filter((item) => item.phone_number);
        return linked.some((item) => item.id === selected) ? selected : (linked[0]?.id ?? "");
      });
      setNumberError(false);
    }).catch(() => {
      if (current) setNumberError(true);
    });
    return () => { current = false; };
  }, [getToken, isSignedIn, numberReload, setPhoneNumbers]);

  useEffect(() => {
    if (!selectedNumberId || !isSignedIn) return;
    let current = true;
    void getFollowUps(selectedNumberId, getToken).then((next) => {
      if (!current) return;
      setState(next);
      setPrompt(next.config?.prompt ?? "");
      setIntervalHours(String(next.config?.interval_hours ?? DEFAULT_INTERVAL));
      setCustomInterval(false);
      setEnabled(next.config?.enabled ?? false);
    }).catch((error: unknown) => {
      if (current) setNotice({ text: errorText(error), error: true });
    });
    return () => { current = false; };
  }, [getToken, isSignedIn, selectedNumberId, settingsReload]);

  useEffect(() => {
    if (!selectedNumberId || !isSignedIn || busy || (!reviewing && !importing && !config?.enabled)) return;
    let current = true;
    let timer: ReturnType<typeof setTimeout>;
    const refresh = async () => {
      try {
        const next = await getFollowUps(selectedNumberId, getToken, page, filter);
        if (current) setState(next);
      } catch {
        // Keep the current results visible while the server reconnects.
      } finally {
        if (current) timer = setTimeout(() => { void refresh(); }, reviewing || importing ? 3000 : 15000);
      }
    };
    timer = setTimeout(() => { void refresh(); }, reviewing || importing ? 3000 : 15000);
    return () => { current = false; clearTimeout(timer); };
  }, [busy, config?.enabled, filter, getToken, importing, isSignedIn, selectedNumberId, page, reviewing]);

  useEffect(() => {
    if (!resultId || !isSignedIn || phoneResult) return;
    let current = true;
    void getChatConversation(resultId, getToken).then((data) => {
      if (current) setThread({ id: resultId, data });
    }).catch((error: unknown) => {
      if (current) setThread({ id: resultId, error: errorText(error) });
    });
    return () => { current = false; };
  }, [config?.last_run_at, getToken, isSignedIn, phoneResult, resultId, result?.status]);

  // Drawer: Escape closes it, the page behind doesn't scroll, focus starts on Close.
  useEffect(() => {
    if (!resultId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setSelectedId(null);
      setDraft(null);
    };
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [resultId]);

  useEffect(() => {
    const list = messagesRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [thread, editing?.id]);

  function closeDrawer() {
    setSelectedId(null);
    setDraft(null);
  }

  function selectNumber(id: string) {
    setNumberId(id);
    setState(null);
    setPage(1);
    setFilter(undefined);
    setSelectedId(null);
    setDraft(null);
    setNotice(null);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !numberId || !valid) return;
    setBusy(true);
    setNotice(null);
    try {
      const next = await saveFollowUps(numberId, { prompt: prompt.trim(), interval_hours: hours, enabled }, getToken);
      setPage(1);
      setFilter(undefined);
      setState(next);
      setNotice({ text: enabled ? `Saved. Automatic follow-ups are on: chats are checked every ${hours} ${hours === 1 ? "hour" : "hours"}.` : "Saved. Run a preview to see what the agent would send." });
    } catch (error) {
      setNotice({ text: errorText(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  async function importChats() {
    if (busy || importing || !numberId) return;
    setBusy(true);
    setNotice(null);
    try {
      setState(await importPhoneChats(numberId, getToken));
    } catch (error) {
      setNotice({ text: errorText(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  async function runReview() {
    if (busy || dirty || reviewing || !numberId) return;
    setBusy(true);
    setNotice(null);
    try {
      const next = await reviewFollowUps(numberId, getToken);
      setPage(1);
      setFilter(undefined);
      setSelectedId(null);
      setDraft(null);
      setState(next);
    } catch (error) {
      setNotice({ text: errorText(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  async function load(nextPage: number, nextFilter: FollowUpStatus | undefined) {
    if (busy || !numberId) return;
    setBusy(true);
    try {
      const next = await getFollowUps(numberId, getToken, nextPage, nextFilter);
      setPage(nextPage);
      setFilter(nextFilter);
      setSelectedId(null);
      setDraft(null);
      setState(next);
    } catch (error) {
      setNotice({ text: errorText(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  async function sendDraft(item: FollowUpResult) {
    const text = (editing?.text ?? item.message ?? "").trim();
    if (busy || !numberId || !text) return;
    setBusy(true);
    setNotice(null);
    try {
      const next = await sendFollowUpDraft(numberId, item.conversation_id, text, getToken, page, filter);
      setDraft(null);
      setState(next);
      setNotice({ text: `Follow-up sent to ${contactName(item)} on WhatsApp.` });
    } catch (error) {
      setNotice({ text: errorText(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  function chooseInterval(value: number | "custom") {
    if (value === "custom") {
      setCustomInterval(true);
      return;
    }
    setCustomInterval(false);
    setIntervalHours(String(value));
  }

  const autoState = !config ? "Not set up" : config.enabled ? "Automatic on" : "Preview only";

  return (
    <div className={`${styles.shell} app-accent-green`}>
      <DashboardSidebar activeLabel="Follow-ups" stackBelow={900} />
      <main className={styles.main}>
        <div className={styles.content}>
          <header className={styles.pageHeader}>
            <div>
              <div className={styles.titleRow}>
                <h1>Follow-ups</h1>
                {number && state ? <span className={styles.statusPill} data-on={config?.enabled || undefined}>
                  <span className={styles.statusDot} aria-hidden="true" />{autoState}
                </span> : null}
              </div>
              <p>Your AI agent re-reads each WhatsApp chat and sends a short follow-up when your rules say it&apos;s time.</p>
            </div>
            <label className={styles.numberPicker}>
              <span>WhatsApp number</span>
              <span className={styles.numberSelect}>
                <WhatsAppGlyph size={16} />
                <select disabled={busy || numbers.length === 0} value={selectedNumberId ?? ""} onChange={(event) => selectNumber(event.target.value)}>
                  <option value="" disabled>{numbers.length ? "Choose a linked number" : numberError || hasPhoneNumbers ? "No numbers available" : "Loading numbers…"}</option>
                  {numbers.map((item) => <option key={item.id} value={item.id}>{item.phone_number}{item.label ? ` · ${item.label}` : ""}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
          </header>

          {numberError || (hasPhoneNumbers && numbers.length === 0) ? <section className={`${styles.card} ${styles.emptyCard}`}>
            <span className={`${styles.cardIcon} ${styles.accentIcon}`}><WhatsAppGlyph size={20} /></span>
            <div>
              <h2>{numberError ? "Could not load your WhatsApp numbers" : "Link a WhatsApp number first"}</h2>
              <p>{numberError ? "Check your connection and try again." : "Follow-ups are sent from a linked number with an active chat agent."}</p>
            </div>
            <div className={styles.emptyActions}>
              {numberError ? <button className={styles.secondaryButton} type="button" onClick={() => { setNumberError(false); setNumberReload((value) => value + 1); }}>Retry</button> : null}
              <Link className={styles.primaryButton} href="/dashboard/phone-numbers">Phone Numbers</Link>
            </div>
          </section> : null}

          {number && state?.ai_ready === false ? <p className={styles.errorNotice} role="alert">
            <AlertTriangle size={15} aria-hidden="true" /> AI follow-ups are not available on the server right now. Your settings are kept; reviews will start once it&apos;s back.
          </p> : null}
          {number && notice ? <p className={notice.error ? styles.errorNotice : styles.notice} role={notice.error ? "alert" : "status"}>
            {notice.error ? <AlertTriangle size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />} {notice.text}
          </p> : null}
          {number && notice?.error && !state ? <button className={styles.secondaryButton} type="button" onClick={() => { setNotice(null); setSettingsReload((value) => value + 1); }}>Retry settings</button> : null}

          {number && state && (config?.last_run_at || state.total) ? <div className={styles.stats} aria-label="Last review">
            <Stat label="Chats checked" value={state.total} />
            <Stat label="Drafts ready" value={state.counts.draft ?? 0} tone="accent" />
            <Stat label="Sent" value={state.counts.sent ?? 0} tone="accent" />
            <Stat label="Skipped" value={state.counts.skipped ?? 0} />
            <Stat label="Need attention" value={failed} tone={failed ? "warn" : undefined} />
          </div> : null}

          {number ? <div className={styles.workspace}>
            <form className={styles.card} aria-labelledby="follow-up-instructions" onSubmit={save}>
              <div className={styles.cardHeader}>
                <span className={`${styles.cardIcon} ${styles.accentIcon}`}><Sparkles size={19} aria-hidden="true" /></span>
                <div>
                  <h2 id="follow-up-instructions">Follow-up rules</h2>
                  <p>Plain words work best: who to follow up, when, and what to say.</p>
                </div>
              </div>

              <div className={styles.promptField}>
                <div className={styles.fieldLabel}>
                  <label htmlFor="follow-up-prompt">Instructions for the agent</label>
                  <span className={styles.counter} data-over={prompt.length > MAX_PROMPT * 0.95 || undefined}>{prompt.length.toLocaleString()} / {MAX_PROMPT.toLocaleString()}</span>
                </div>
                <textarea
                  disabled={!state || busy}
                  id="follow-up-prompt"
                  maxLength={MAX_PROMPT}
                  placeholder="e.g. Follow up with customers who asked about prices but didn't order after 24 hours. Ask if they have any questions. Keep it short and friendly."
                  rows={7}
                  value={state ? prompt : ""}
                  onChange={(event) => setPrompt(event.target.value)}
                />
                <div className={styles.exampleButtons} aria-label="Example instructions">
                  {examples.map((example) => (
                    <button aria-pressed={prompt === example.prompt} disabled={!state || busy} key={example.label} onClick={() => setPrompt(example.prompt)} type="button">{example.label}</button>
                  ))}
                </div>
              </div>

              <fieldset className={styles.intervalField} disabled={!state || busy}>
                <legend>Check chats every</legend>
                <div className={styles.segmented}>
                  {intervalPresets.map((value) => (
                    <button aria-pressed={!showCustom && hours === value} key={value} onClick={() => chooseInterval(value)} type="button">{value} h</button>
                  ))}
                  <button aria-pressed={showCustom} onClick={() => chooseInterval("custom")} type="button">Custom</button>
                </div>
                {showCustom ? <label className={styles.customInterval}>
                  <input aria-label="Hours between checks" min={1} max={8760} step={1} required type="number" value={interval} onChange={(event) => setIntervalHours(event.target.value)} />
                  <span>hours (1–8,760)</span>
                </label> : null}
              </fieldset>

              <div className={styles.automationSetting}>
                <div>
                  <strong id="follow-up-auto-label">Send follow-ups automatically</strong>
                  <span>{enabled ? `When saved, the agent sends due follow-ups on WhatsApp every ${valid ? hours : "…"} h.` : "Off: previews only. Nothing is sent until you send a draft yourself."}</span>
                </div>
                <button
                  aria-checked={Boolean(state && enabled)}
                  aria-labelledby="follow-up-auto-label"
                  className={styles.switch}
                  disabled={!state || busy}
                  onClick={() => setEnabled((value) => !value)}
                  role="switch"
                  type="button"
                >
                  <span className={styles.switchKnob} />
                </button>
              </div>

              <ul className={styles.guarantees}>
                <li><ShieldCheck size={14} aria-hidden="true" />At most one follow-up per customer message, never repeated.</li>
                <li><ShieldCheck size={14} aria-hidden="true" />Skips closed chats, groups, and chats where the AI is paused.</li>
                <li><ShieldCheck size={14} aria-hidden="true" />Respects customers who ask not to be contacted.</li>
              </ul>

              <div className={styles.formFooter}>
                <span className={styles.saveState}>{!state ? "Loading…" : dirty ? "Unsaved changes" : "All changes saved"}</span>
                <div className={styles.formActions}>
                  <button className={styles.secondaryButton} disabled={!state || busy || reviewing || dirty} onClick={() => { void runReview(); }} title={dirty ? "Save your changes first" : undefined} type="button">
                    <Eye size={15} aria-hidden="true" /> Preview
                  </button>
                  <button className={styles.primaryButton} disabled={!state || !valid || !dirty || busy} type="submit">
                    {busy && dirty ? <Loader2 className={styles.spin} size={15} aria-hidden="true" /> : null} Save rules
                  </button>
                </div>
              </div>
            </form>

            <section className={`${styles.card} ${styles.reviewCard}`} aria-labelledby="follow-up-review">
              <div className={styles.cardHeader}>
                <span className={`${styles.cardIcon} ${styles.accentIcon}`}><MessageSquareText size={19} aria-hidden="true" /></span>
                <div>
                  <h2 id="follow-up-review">Review</h2>
                  <p>{config?.last_run_at ? `Last checked ${relativeTime(config.last_run_at)}` : "No chats checked yet"}{number.label ? ` · ${number.label}` : ""}</p>
                </div>
              </div>

              {phoneImport ? <PhoneImportPanel busy={busy} importing={importing} info={phoneImport} onImport={() => { void importChats(); }} /> : null}

              {reviewing ? <div className={styles.progress} role="status">
                <Loader2 className={styles.spin} size={16} aria-hidden="true" />
                <span>{config?.running ? `Reading chats… ${state?.total ?? 0} checked so far` : "Review queued, starting shortly…"}</span>
                <span className={styles.progressBar} aria-hidden="true" />
              </div> : config?.enabled && config.next_run_at ? <div className={styles.recheck}>
                <CalendarClock size={16} aria-hidden="true" />
                <span>Next automatic check <strong>{relativeTime(config.next_run_at)}</strong></span>
                <time dateTime={config.next_run_at}>{formatTime(config.next_run_at)}</time>
              </div> : null}
              {config?.last_error && !reviewing ? <p className={styles.errorNotice} role="alert"><AlertTriangle size={15} aria-hidden="true" /> {config.last_error}</p> : null}

              {config?.last_run_at || state?.results.length ? <>
                <div className={styles.filters} role="tablist" aria-label="Filter results">
                  {filters.map((item) => {
                    const count = item.value ? (state?.counts[item.value] ?? 0) + (item.value === "failed" ? (state?.counts.sending ?? 0) : 0) : (state?.total ?? 0);
                    if (item.value && !count && filter !== item.value) return null;
                    return <button aria-selected={filter === item.value} disabled={busy} key={item.label} onClick={() => { void load(1, item.value); }} role="tab" type="button">
                      {item.label}<span>{count}</span>
                    </button>;
                  })}
                </div>

                {state?.results.length ? <ul className={styles.conversations} aria-label="Reviewed conversations">
                  {state.results.map((item) => <li key={item.conversation_id}>
                    <button aria-expanded={resultId === item.conversation_id} aria-haspopup="dialog" className={styles.conversation} onClick={() => { setSelectedId(item.conversation_id); setDraft(null); }} type="button">
                      <span className={styles.avatar} aria-hidden="true">{initials(contactName(item))}</span>
                      <span className={styles.contactText}>
                        <strong>{contactName(item)}{item.source === "phone" ? <Smartphone className={styles.rowSource} size={12} aria-label="From phone" /> : null}</strong>
                        <span>{item.message && item.status !== "skipped" ? item.message : item.reason}</span>
                      </span>
                      <span className={styles.decisionBadge} data-status={item.status}>{statusLabels[item.status]}</span>
                    </button>
                  </li>)}
                </ul> : <p className={styles.muted}>{reviewing ? "Results appear here as chats are checked." : "Nothing in this view."}</p>}

                {pages > 1 || page > 1 ? <div className={styles.pager}>
                  <button className={styles.secondaryButton} disabled={busy || page <= 1} onClick={() => { void load(page - 1, filter); }} type="button">Previous</button>
                  <span>Page {page} of {pages}</span>
                  <button className={styles.secondaryButton} disabled={busy || page >= pages} onClick={() => { void load(page + 1, filter); }} type="button">Next</button>
                </div> : null}
              </> : <ol className={styles.steps}>
                <li data-done={Boolean(config) || undefined}><span>1</span><div><strong>Write your rules</strong><p>Say who should get a follow-up and when.</p></div></li>
                <li data-done={Boolean(config?.last_run_at) || undefined}><span>2</span><div><strong>Preview</strong><p>The agent reads your chats and drafts messages. Nothing is sent.</p></div></li>
                <li data-done={Boolean(config?.enabled) || undefined}><span>3</span><div><strong>Send</strong><p>Send drafts one by one, or switch on automatic follow-ups.</p></div></li>
              </ol>}

            </section>
          </div> : null}
        </div>
      </main>

      {result ? <div className={styles.drawerLayer}>
        <div className={styles.backdrop} aria-hidden="true" onClick={closeDrawer} />
        <aside aria-labelledby="follow-up-drawer-title" aria-modal="true" className={styles.drawer} role="dialog">
          <header className={styles.drawerHeader}>
            <span className={styles.avatar} aria-hidden="true">{initials(contactName(result))}</span>
            <div>
              <h2 id="follow-up-drawer-title">{contactName(result)}</h2>
              <p>{result.peer_name && result.peer_phone ? result.peer_phone : "WhatsApp chat"}</p>
            </div>
            {phoneResult ? <span className={styles.sourceTag}><Smartphone size={12} aria-hidden="true" /> From phone</span> : <Link className={styles.iconLink} href={`/dashboard/conversations/${encodeURIComponent(result.conversation_id)}`} title="Open full conversation">
              <ExternalLink size={16} aria-hidden="true" /><span className={styles.srOnly}>Open full conversation</span>
            </Link>}
            <button className={styles.iconLink} onClick={closeDrawer} ref={closeRef} title="Close" type="button">
              <X size={18} aria-hidden="true" /><span className={styles.srOnly}>Close</span>
            </button>
          </header>

          <div className={styles.decision} data-status={result.status}>
            <span className={styles.decisionBadge} data-status={result.status}>{statusLabels[result.status]}</span>
            <p>{result.reason}</p>
            {result.checked_at ? <time dateTime={result.checked_at}>Checked {relativeTime(result.checked_at)}</time> : null}
          </div>

          <div className={styles.messages} ref={messagesRef}>
            {phoneResult ? result.messages?.map((message, index) => (
              <ChatBubble key={index} message={message.content} outgoing={message.role === "assistant"} time={message.created_at} />
            )) : null}
            {phoneResult ? null : thread?.id !== resultId ? <p className={styles.muted} role="status">Loading conversation…</p> : thread?.error ? <p className={styles.errorNotice}>{thread.error}</p> : null}
            {!phoneResult && thread && thread.id === resultId && !thread.data?.messages?.length && !thread.error ? <p className={styles.muted}>No messages in this chat yet.</p> : null}
            {!phoneResult && thread?.id === resultId ? thread?.data?.messages?.map((message) => (
              <ChatBubble key={message.seq} message={message.content} outgoing={message.role === "assistant"} time={message.created_at} />
            )) : null}
            {result.message && result.status !== "sent" && !editing ? <ChatBubble label={result.status === "draft" ? "AI follow-up draft" : "Follow-up"} message={result.message} outgoing draft /> : null}
          </div>

          {result.status === "draft" && result.message ? <footer className={styles.drawerFooter}>
            {editing ? <div className={styles.draftEditor}>
              <label htmlFor="follow-up-draft">Edit before sending</label>
              <textarea autoFocus id="follow-up-draft" maxLength={MAX_MESSAGE} rows={4} value={editing.text} onChange={(event) => setDraft({ id: editing.id, text: event.target.value })} />
            </div> : null}
            <div className={styles.formActions}>
              {editing ? <button className={styles.secondaryButton} disabled={busy} onClick={() => setDraft(null)} type="button">Cancel</button>
                : <button className={styles.secondaryButton} disabled={busy || reviewing} onClick={() => setDraft({ id: result.conversation_id, text: result.message ?? "" })} type="button"><Pencil size={14} aria-hidden="true" /> Edit</button>}
              <button className={styles.primaryButton} disabled={busy || reviewing || (editing ? !editing.text.trim() : false)} onClick={() => { void sendDraft(result); }} type="button">
                {busy ? <Loader2 className={styles.spin} size={15} aria-hidden="true" /> : <Send size={14} aria-hidden="true" />} Send now
              </button>
            </div>
          </footer> : null}
        </aside>
      </div> : null}
    </div>
  );
}

// Imports the phone's recent 1:1 chats so follow-ups check them too. They stay
// out of the Conversations page; this is only for follow-ups.
function PhoneImportPanel({ busy, importing, info, onImport }: { busy: boolean; importing: boolean; info: PhoneImport; onImport: () => void }) {
  const text = info.state === "waiting" ? "Asking your phone for its chats… Keep WhatsApp open on your phone."
    : info.state === "receiving" ? `Receiving chats from your phone… ${info.received_chats} so far.`
      : info.state === "no_answer" ? "Your phone didn't send any chats. Open WhatsApp on your phone, make sure it's online, and try again."
        : info.total_chats ? `${info.total_chats} chats from your phone are checked too${info.last_imported_at ? ` · imported ${relativeTime(info.last_imported_at)}` : ""}.`
          : `Follow-ups only see chats that came in through Wapnex. Import the last ${info.days} days of chats from your phone so they're checked too.`;
  return (
    <div className={styles.importPanel} data-state={info.state} role="status">
      <span className={styles.importIcon}>{importing ? <Loader2 className={styles.spin} size={16} aria-hidden="true" /> : <Smartphone size={16} aria-hidden="true" />}</span>
      <p>{text}</p>
      {importing ? null : <button className={styles.secondaryButton} disabled={busy} onClick={onImport} type="button">
        {info.total_chats || info.state === "no_answer" ? "Import again" : "Import chats"}
      </button>}
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone?: "accent" | "warn" }) {
  return (
    <div className={styles.stat} data-tone={tone}>
      <strong>{value.toLocaleString()}</strong>
      <span>{label}</span>
    </div>
  );
}

function ChatBubble({ label, message, time, outgoing = false, draft = false }: { label?: string; message: string; time?: string; outgoing?: boolean; draft?: boolean }) {
  return (
    <div className={styles.bubble} data-outgoing={outgoing || undefined} data-draft={draft || undefined}>
      {label ? <span className={styles.bubbleLabel}>{label}</span> : null}
      <p>{message}</p>
      {time ? <time dateTime={time}>{bubbleTime(time)}</time> : null}
    </div>
  );
}
