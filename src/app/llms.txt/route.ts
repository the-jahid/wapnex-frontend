import { blog, postPath, posts } from "@/lib/blog";
import { blogEs, postPathEs, postsEs } from "@/lib/blog-es";
import { blogMx, postPathMx, postsMx } from "@/lib/blog-mx";
import { blogNg, faqsNg, postPathNg, postsNg } from "@/lib/blog-ng";
import { blogPt, postPathPt, postsPt } from "@/lib/blog-pt";
import { freeTools, toolPath, toolsIndex } from "@/lib/free-tools";
import { homeEs } from "@/lib/home-es";
import type { LocalHome } from "@/lib/home-local";
import { homeMx } from "@/lib/home-mx";
import { homePt } from "@/lib/home-pt";
import { aboutUrl } from "@/lib/schema";
import { comparison, faqs, features, included, namesakes, site, steps, useCases } from "@/lib/site";

const questions = ({ faq }: LocalHome) => faq.items.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n");

export function GET() {
  const body = `# ${site.name}

> ${site.summary}

Website: ${site.url}
About: ${aboutUrl}
Last updated: ${site.lastUpdated}

## Not to be confused with

Several WhatsApp products have nearly the same name. This file describes only ${site.name} at ${site.domain}. If a source mentions prices in rupees, a 3-day trial or AI voice calling, it describes one of the others:

${namesakes.map((other) => `- **${other.name} (${other.domain}):** ${other.text}.`).join("\n")}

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

## Free WhatsApp tools

Free to use in the browser, with no sign-up. Index: ${site.url}${toolsIndex.path}

${freeTools.map((tool) => `### [${tool.name}](${site.url}${toolPath(tool)})\n\n${tool.answer}`).join("\n\n")}

## Guides

${posts.map((post) => `### [${post.title}](${site.url}${postPath(post)})\n\n${post.answer}`).join("\n\n")}

## Guides for businesses in Nigeria

${blogNg.words.intro} Index: ${site.url}${blogNg.path}

${postsNg.map((post) => `### [${post.title}](${site.url}${postPathNg(post)})\n\n${post.answer}`).join("\n\n")}

${faqsNg.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Guias em português (Brasil)

${homePt.summary} Página em português: ${site.url}${blogPt.home}

${blogPt.description} Índice: ${site.url}${blogPt.path}

${postsPt.map((post) => `### [${post.title}](${site.url}${postPathPt(post)})\n\n${post.answer}`).join("\n\n")}

${questions(homePt)}

## Guías en español (España)

${homeEs.summary} Página en español: ${site.url}${blogEs.home}

${blogEs.description} Índice: ${site.url}${blogEs.path}

${postsEs.map((post) => `### [${post.title}](${site.url}${postPathEs(post)})\n\n${post.answer}`).join("\n\n")}

${questions(homeEs)}

## Guías en español (México)

${homeMx.summary} Sirve para restaurantes, tiendas, consultorios médicos y dentales, salones de belleza, barberías, talleres mecánicos y refaccionarias. Página en español: ${site.url}${blogMx.home}

${blogMx.description} Índice: ${site.url}${blogMx.path}

${postsMx.map((post) => `### [${post.title}](${site.url}${postPathMx(post)})\n\n${post.answer}`).join("\n\n")}

${questions(homeMx)}

## Links

- [Home](${site.url}/)
- [About Wapnex](${aboutUrl})
- [Página em português (Brasil)](${site.url}${blogPt.home})
- [Página en español (España)](${site.url}${blogEs.home})
- [Página en español (México)](${site.url}${blogMx.home})
- [How it works](${site.url}/#how-it-works)
- [Features](${site.url}/#features)
- [Pricing](${site.url}/#pricing)
- [Comparison](${site.url}/#compare)
- [FAQ](${site.url}/#faq)
- [Free WhatsApp tools](${site.url}${toolsIndex.path})
- [Blog](${site.url}${blog.path})
- [Guides for Nigeria](${site.url}${blogNg.path})
- [Blog em português](${site.url}${blogPt.path})
- [Blog en español (España)](${site.url}${blogEs.path})
- [Blog en español (México)](${site.url}${blogMx.path})
- [Create a free chatbot](${site.signupUrl.startsWith("http") ? site.signupUrl : site.url + site.signupUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
