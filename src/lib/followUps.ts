import { serverFetch, type AuthTokenGetter } from "./api";

export type FollowUpSettings = { prompt: string; interval_hours: number; enabled: boolean };
export type FollowUpStatus = "draft" | "sent" | "skipped" | "failed" | "sending";
export type FollowUpResult = {
  conversation_id: string;
  peer_name: string | null;
  peer_phone: string | null;
  status: FollowUpStatus;
  reason: string;
  message: string | null;
  checked_at?: string;
  // "phone": a chat imported from the phone for follow-ups only; its id is
  // "phone:<jid>" and its messages come inline (it has no conversation page).
  source?: "app" | "phone";
  messages?: { role: "user" | "assistant"; content: string; created_at: string }[];
};
export type PhoneImport = {
  state: "idle" | "waiting" | "receiving" | "done" | "no_answer";
  requested_at: string | null;
  received_chats: number;
  total_chats: number;
  last_imported_at: string | null;
  days: number;
};
export type FollowUpState = {
  config: (FollowUpSettings & {
    next_run_at: string | null;
    last_run_at: string | null;
    last_error: string | null;
    running: boolean;
    queued: boolean;
  }) | null;
  results: FollowUpResult[];
  total: number;
  // Rows matching the status filter (equals total without one). Absent from older servers.
  filtered_total?: number;
  counts: Partial<Record<FollowUpStatus, number>>;
  page_size: number;
  // False when the server has no AI key for follow-ups. Absent from older servers.
  ai_ready?: boolean;
  // Absent from older servers.
  phone_import?: PhoneImport;
};

async function request(numberId: string, suffix: string, getToken: AuthTokenGetter, init?: RequestInit): Promise<FollowUpState> {
  const response = await serverFetch(`/v1/dashboard/follow-ups/${encodeURIComponent(numberId)}${suffix}`, init, getToken);
  const result = await response.json().catch(() => null) as { success?: boolean; data?: FollowUpState; message?: string } | null;
  if (!response.ok || !result?.success || !result.data) {
    throw new Error(result?.message || `Could not load follow-ups (${response.status})`);
  }
  return result.data;
}

function query(page: number, status?: FollowUpStatus) {
  const params = new URLSearchParams({ page: String(page) });
  if (status) params.set("status", status);
  return `?${params}`;
}

export function getFollowUps(numberId: string, getToken: AuthTokenGetter, page = 1, status?: FollowUpStatus) {
  return request(numberId, query(page, status), getToken);
}

export function saveFollowUps(numberId: string, settings: FollowUpSettings, getToken: AuthTokenGetter) {
  return request(numberId, "", getToken, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(settings),
  });
}

export function reviewFollowUps(numberId: string, getToken: AuthTokenGetter) {
  return request(numberId, "/review", getToken, { method: "POST" });
}

// Sends one previewed draft now, with the owner's edits if given.
export function sendFollowUpDraft(
  numberId: string,
  conversationId: string,
  message: string,
  getToken: AuthTokenGetter,
  page = 1,
  status?: FollowUpStatus,
) {
  return request(numberId, `/results/${encodeURIComponent(conversationId)}/send${query(page, status)}`, getToken, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
}

// Asks the phone for its recent 1:1 chats, kept for follow-ups only.
export function importPhoneChats(numberId: string, getToken: AuthTokenGetter) {
  return request(numberId, "/phone-chats/import", getToken, { method: "POST" });
}
