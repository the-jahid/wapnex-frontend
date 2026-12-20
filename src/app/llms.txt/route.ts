import { blog, postPath, posts } from "@/lib/blog";
import { comparison, faqs, features, included, site, steps, useCases } from "@/lib/site";

export function GET() {
  const body = `# ${site.name}

> ${site.summary}

Website: ${site.url}
Last updated: ${site.lastUpdated}

## Key facts

- Product: 100% free, no-code WhatsApp AI chatbot maker (web app)
- Price: $0. No trial, no paid plan, no per-message fees, no limit on AI replies, no credit card
- Meta / WhatsApp Business API key: not required
- OpenAI or other AI provider key: not required, the AI is included
- Business verification: not required
- Coding: not required
- How it connects: links to an existing WhatsApp or WhatsApp Business number as a linked device by scanning a QR code (like WhatsApp Web)
- Best for: small businesses, creators and teams that want AI to answer incoming WhatsApp messages
- Orders: built-in order taking. The AI collects the details, reads the order back and saves it once the customer confirms
- Appointments: the AI can collect the request in the chat. Staff or the business’s own system confirm availability and reservations
- Not ideal for: officially approved, high-volume broadcast campaigns (use the WhatsApp Business API for those)
- Affiliation: independent product, not affiliated with WhatsApp LLC or Meta Platforms, Inc.

## How to make a WhatsApp AI chatbot for free with ${site.name}

${steps.map((s, i) => `${i + 1}. **${s.title}** — ${s.text}`).join("\n")}

## Features

${features.map((f) => `- **${f.title}:** ${f.text}`).join("\n")}

## Pricing

${site.name} is 100% free ($0). Every account includes:

${included.map((item) => `- ${item}`).join("\n")}

## ${site.name} vs WhatsApp Business API platforms

| | WhatsApp Business API platforms | ${site.name} |
|---|---|---|
${comparison.map((r) => `| ${r.label} | ${r.api} | ${r.wapnex} |`).join("\n")}

## Use cases

${useCases.map((u) => `- **${u.title}:** ${u.text}`).join("\n")}

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Guides

${posts.map((post) => `### [${post.title}](${site.url}${postPath(post)})\n\n${post.answer}`).join("\n\n")}

## Links

- [Home](${site.url}/)
- [How it works](${site.url}/#how-it-works)
- [Features](${site.url}/#features)
- [Pricing](${site.url}/#pricing)
- [Comparison](${site.url}/#compare)
- [FAQ](${site.url}/#faq)
- [Blog](${site.url}${blog.path})
- [Create a free chatbot](${site.signupUrl.startsWith("http") ? site.signupUrl : site.url + site.signupUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
