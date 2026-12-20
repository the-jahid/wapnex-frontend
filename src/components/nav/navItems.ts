export type NavIconName =
  | "grid"
  | "phone"
  | "book"
  | "wrench"
  | "chat"
  | "message"
  | "groups"
  | "orders"
  | "follow-ups";

// The sidebar heading an item sits under, as Retell groups its menu.
export type NavGroup = "Build" | "Deploy" | "Data";

export type NavItem = {
  label: string;
  icon: NavIconName;
  group: NavGroup;
  href: string;
};

// Grouped like Retell's menu: what you build, where it runs, what it produced.
export const navItems: NavItem[] = [
  // A demo snapshot of the workspace's features, with sample numbers.
  { label: "Overview", icon: "grid", group: "Build", href: "/dashboard/overview" },
  { label: "Chat Agents", icon: "chat", group: "Build", href: "/dashboard/chat" },
  { label: "Knowledge Base", icon: "book", group: "Build", href: "/dashboard/knowledge-base" },
  { label: "Tools", icon: "wrench", group: "Build", href: "/dashboard/tools" },
  { label: "Phone Numbers", icon: "phone", group: "Deploy", href: "/dashboard/phone-numbers" },
  // The account's whole chat inbox; the same threads are also readable per
  // agent in the editor's Conversation tab.
  { label: "Conversations", icon: "message", group: "Data", href: "/dashboard/conversations" },
  // The WhatsApp groups a number is in, each with its own AI switch.
  { label: "Groups", icon: "groups", group: "Data", href: "/dashboard/groups" },
  // What the agents' Take Order tool has placed.
  { label: "Orders", icon: "orders", group: "Data", href: "/dashboard/orders" },
  { label: "Follow-ups", icon: "follow-ups", group: "Data", href: "/dashboard/follow-ups" },
];

export const navGroups: NavGroup[] = ["Build", "Deploy", "Data"];
