/**
 * The free WhatsApp tools under /tools, in the order the index shows them. Their forms are in
 * src/app/(main)/tools/_tools and the text under each one is in src/app/(main)/tools/_content.
 * `name` is the heading and what links call the tool. `next` is the sign-up line under its form.
 */
export const toolsIndex = {
  path: "/tools",
  title: "Free WhatsApp tools for your business",
  seoTitle: "Free WhatsApp tools: link, QR code, button and auto reply",
  description:
    "Five free WhatsApp tools: a link generator, a QR code, a website chat button, auto reply messages and direct messages to unsaved numbers. No sign-up.",
};

export const freeTools = [
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp link generator",
    short: "Link generator",
    seoTitle: "WhatsApp link generator: free wa.me link with a message",
    description:
      "Make a free WhatsApp link with your number and a message already typed in. Copy it for Instagram, Google, email or your website. No sign-up, and it never expires.",
    intro: "Type your number, add a message if you like, and copy a link that opens a chat with you.",
    answer:
      "A WhatsApp link opens a chat with you, so nobody has to save your number first. It is wa.me/ followed by your full phone number with the country code, in digits only. Add ?text= and a message, and the customer finds it already typed in. This free generator gets the format right for you. The link is WhatsApp’s own, so it has no expiry date and doesn’t pass through Wapnex.",
    use: "Share a chat link in a bio, an email, a post or an ad",
    gives: "A wa.me link, and the same link as HTML",
    next: "Your link brings the messages in. Let AI answer them, day and night, on the same number.",
    icon: "link",
    published: "2027-01-01",
    updated: "2027-01-01",
  },
  {
    slug: "whatsapp-chat-button-generator",
    name: "WhatsApp chat button generator",
    short: "Chat button generator",
    seoTitle: "WhatsApp chat button generator: free website HTML code",
    description:
      "Design a WhatsApp chat button for your website and copy the HTML. Floating icon or button with text, for WordPress, Shopify, Wix and Squarespace. Free, no script.",
    intro: "Choose a style and colour, then paste one piece of HTML into your website.",
    answer:
      "To add a WhatsApp chat button to your website, type your number, choose a floating icon or a button with text, and copy the code. Paste it just before the closing body tag, or into your site builder’s custom code box. It is one plain HTML link with its styles inside. It loads no script, so it won’t slow the page down, and it carries no Wapnex branding.",
    use: "Let website visitors start a chat",
    gives: "HTML to paste into your site",
    next: "Visitors expect a quick answer when they press that button. Let AI give it, even at night.",
    icon: "button",
    published: "2027-01-01",
    updated: "2027-01-01",
  },
  {
    slug: "whatsapp-auto-reply-generator",
    name: "WhatsApp auto reply generator",
    short: "Auto reply generator",
    seoTitle: "WhatsApp auto reply generator: free messages to copy",
    description:
      "Write a WhatsApp auto reply in seconds: greeting, closed, busy, holiday, price, booking and order messages for your kind of business. Free samples to copy and paste.",
    intro: "Pick the situation and your kind of business, and copy a message that’s ready to use.",
    answer:
      "A good WhatsApp auto reply says who you are, when you’ll answer and what you need to know. This free generator writes three versions for your business: friendly, formal and short. Copy one into the WhatsApp Business app under Tools, as a greeting message, an away message or a quick reply. Those messages send the same text to everyone. If you want each question answered, you need an AI agent instead.",
    use: "Greet customers, or tell them you’re closed or busy",
    gives: "Three messages to paste into WhatsApp Business",
    next: "These messages say you’ll reply later. An AI agent reads the question and answers it now.",
    icon: "reply",
    published: "2027-01-01",
    updated: "2027-01-01",
  },
  {
    slug: "whatsapp-qr-code-generator",
    name: "WhatsApp QR code generator",
    short: "QR code generator",
    seoTitle: "WhatsApp QR code generator: free, with logo and message",
    description:
      "Make a WhatsApp QR code with your number, a message and your logo, or a sign ready to print. Free PNG and SVG downloads, no sign-up, and the code never expires.",
    intro: "Make a code customers scan to chat with you, with your logo in it or on a sign to print.",
    answer:
      "To make a WhatsApp QR code, type your number, add a message if you like, and download the code as a PNG or SVG. When someone scans it, their phone opens a chat with you. This generator is free and puts WhatsApp’s own wa.me link in the code, so there is no expiry date, no scan limit and no redirect through Wapnex. You can add your logo, choose a colour, or download a sign for your counter.",
    use: "Turn people in your shop into WhatsApp chats",
    gives: "A PNG or SVG code, or a sign to print",
    next: "When customers scan your code, AI can send the menu, give prices and take the order.",
    icon: "qr",
    published: "2027-01-01",
    updated: "2027-01-01",
  },
  {
    slug: "whatsapp-direct-message",
    name: "WhatsApp direct message without saving the number",
    short: "Direct message",
    seoTitle: "WhatsApp direct message without saving the number, free",
    description:
      "Send a WhatsApp message without saving the number. Paste it, type your text and open the chat on Android, iPhone or a computer. Free, with no app to install.",
    intro: "Paste a number, and the chat opens in WhatsApp. No need to add a contact.",
    answer:
      "To message someone on WhatsApp without saving their number, paste the number above, check the country and press Open in WhatsApp. The chat opens with your text typed in, and you press send. It works on Android, iPhone and computers, with no app to install. It uses WhatsApp’s own click-to-chat link, so the message goes from your own account. Your number is still visible to the other person.",
    use: "Write to someone once without adding a contact",
    gives: "An open chat, on your phone or in WhatsApp Web",
    next: "Writing the same answers all day? Let AI reply to your customers from your own number.",
    icon: "send",
    published: "2027-01-01",
    updated: "2027-01-01",
  },
] as const;

export type FreeTool = (typeof freeTools)[number];

export const toolPath = (tool: FreeTool) => `${toolsIndex.path}/${tool.slug}`;

export function findTool(slug: string) {
  return freeTools.find((tool) => tool.slug === slug);
}
