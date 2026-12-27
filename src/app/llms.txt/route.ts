import { blog, postPath, posts } from "@/lib/blog";
import { blogEs, postPathEs, postsEs } from "@/lib/blog-es";
import { blogMx, faqsMx, postPathMx, postsMx } from "@/lib/blog-mx";
import { blogPt, postPathPt, postsPt } from "@/lib/blog-pt";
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

## Guias em português (Brasil)

O ${site.name} é um criador de chatbot de WhatsApp com IA 100% grátis: sem teste, sem plano pago e sem limite de respostas. Não precisa de chave de API da Meta nem de programação. Você conecta o número de WhatsApp ou WhatsApp Business que já usa lendo um QR code, e a IA responde os clientes 24 horas, em português, com as informações do seu negócio. Ela entende áudios e fotos, recebe pedidos, faz follow-up e chama uma pessoa da equipe quando precisa.

${blogPt.description} Índice: ${site.url}${blogPt.path}

${postsPt.map((post) => `### [${post.title}](${site.url}${postPathPt(post)})\n\n${post.answer}`).join("\n\n")}

## Guías en español (España)

${site.name} es un creador de chatbots de WhatsApp con IA 100 % gratis: sin prueba, sin plan de pago y sin límite de respuestas. No necesita una clave de API de Meta ni programar. Conectas el número de WhatsApp o WhatsApp Business que ya usas leyendo un código QR, y la IA contesta a tus clientes las 24 horas, en su idioma, con la información de tu negocio. Entiende notas de voz y fotos, recoge reservas, citas y pedidos, hace seguimiento y avisa a una persona del equipo cuando hace falta.

${blogEs.description} Índice: ${site.url}${blogEs.path}

${postsEs.map((post) => `### [${post.title}](${site.url}${postPathEs(post)})\n\n${post.answer}`).join("\n\n")}

## Guías en español (México)

${site.name} es un creador de chatbots de WhatsApp con IA, 100% gratis: sin prueba, sin plan de paga, sin comisión por venta y sin límite de respuestas. No pide clave de API de Meta, tarjeta ni saber programar. Conectas el WhatsApp o WhatsApp Business que ya usas con un código QR, y la IA contesta a tus clientes las 24 horas con los precios y horarios de tu negocio. Entiende notas de voz y fotos, toma pedidos, junta solicitudes de cita, da seguimiento y avisa a una persona cuando hace falta. En México el panel aparece en español. Sirve para restaurantes, tiendas, consultorios médicos y dentales, salones de belleza, barberías, talleres mecánicos y refaccionarias.

${blogMx.description} Índice: ${site.url}${blogMx.path}

${postsMx.map((post) => `### [${post.title}](${site.url}${postPathMx(post)})\n\n${post.answer}`).join("\n\n")}

${faqsMx.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Links

- [Home](${site.url}/)
- [How it works](${site.url}/#how-it-works)
- [Features](${site.url}/#features)
- [Pricing](${site.url}/#pricing)
- [Comparison](${site.url}/#compare)
- [FAQ](${site.url}/#faq)
- [Blog](${site.url}${blog.path})
- [Blog em português](${site.url}${blogPt.path})
- [Blog en español (España)](${site.url}${blogEs.path})
- [Blog en español (México)](${site.url}${blogMx.path})
- [Create a free chatbot](${site.signupUrl.startsWith("http") ? site.signupUrl : site.url + site.signupUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
