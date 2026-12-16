import { posts } from "@/lib/blog";
import { comparison, faqs, features, site, steps, useCases } from "@/lib/site";

export function GET() {
  const body = `# ${site.name}

> ${site.summary}

Website: ${site.url}
Last updated: ${site.lastUpdated}

## Key facts

- Product: free, no-code WhatsApp AI chatbot maker (web app)
- Price: free — no subscription, no per-message fees, no credit card
- Meta / WhatsApp Business API key: not required
- Business verification: not required
- Coding: not required
- How it connects: links to an existing WhatsApp or WhatsApp Business number as a linked device by scanning a QR code (like WhatsApp Web)
- Best for: small businesses, creators and teams that want AI to answer incoming WhatsApp messages
- Not ideal for: officially approved, high-volume broadcast campaigns (use the WhatsApp Business API for those)
- Affiliation: independent product, not affiliated with WhatsApp LLC or Meta Platforms, Inc.

## How to create a WhatsApp AI chatbot with ${site.name}

${steps.map((s, i) => `${i + 1}. **${s.title}** — ${s.text}`).join("\n")}

## Features

${features.map((f) => `- **${f.title}:** ${f.text}`).join("\n")}

## ${site.name} vs WhatsApp Business API platforms

| | WhatsApp Business API platforms | ${site.name} |
|---|---|---|
${comparison.map((r) => `| ${r.label} | ${r.api} | ${r.wapnex} |`).join("\n")}

## Use cases

${useCases.map((u) => `- **${u.title}:** ${u.text}`).join("\n")}

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Wapnex blog

- [All guides](${site.url}/blog)
${posts.map((post) => `- [${post.title}](${site.url}/blog/${post.slug}) — ${post.description}`).join("\n")}

## Links

- [Home](${site.url}/)
- [How it works](${site.url}/#how-it-works)
- [Features](${site.url}/#features)
- [Comparison](${site.url}/#compare)
- [FAQ](${site.url}/#faq)
- [Create a free chatbot](${site.signupUrl.startsWith("http") ? site.signupUrl : site.url + site.signupUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
