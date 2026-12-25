import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCards } from "@/app/(main)/blog/_parts/post-cards";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { blogPt, coverPathPt, findPostPt, formatDatePt, postPathPt, postsPt, ptStart } from "@/lib/blog-pt";
import { site } from "@/lib/site";
import { contents } from "../_posts";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return postsPt.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/pt-br/blog/[slug]">): Promise<Metadata> {
  const post = findPostPt((await params).slug);
  if (!post) return { title: "Página não encontrada", robots: { index: false }, alternates: null };
  const { title, description, published, updated, category, cover } = post;
  const images = [{ url: coverPathPt(post), width: 1600, height: 840, alt: cover }];
  return {
    title: { absolute: post.seoTitle },
    description,
    keywords: null,
    alternates: { canonical: postPathPt(post) },
    openGraph: {
      type: "article",
      url: postPathPt(post),
      siteName: site.name,
      title,
      description,
      locale: blogPt.ogLocale,
      publishedTime: published,
      modifiedTime: updated,
      authors: [site.url],
      section: category,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PortuguesePostPage({ params }: PageProps<"/pt-br/blog/[slug]">) {
  const post = findPostPt((await params).slug);
  if (!post) notFound();
  const { sections, faqs, sources } = contents[post.slug];
  const plainFaqs = faqs.flatMap(({ q, a }) => (typeof a === "string" ? [{ q, a }] : []));
  const at = postsPt.indexOf(post);
  const next = [1, 2, 3].map((step) => postsPt[(at + step) % postsPt.length]);
  const url = site.url + postPathPt(post);
  const publisher = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
  };

  return (
    <>
      <article className="post">
        <header className="wrap blog-head">
          <nav aria-label="Navegação estrutural" className="post-crumbs">
            <Link href="/">{site.name}</Link> / <Link href={blogPt.path}>Guias</Link>
          </nav>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <b>{post.category}</b> <span>Pela equipe do Wapnex</span>{" "}
            <span>Atualizado em <time dateTime={post.updated}>{formatDatePt(post.updated)}</time></span>
          </p>
        </header>
        <Image
          className="post-cover"
          src={coverPathPt(post)}
          alt={post.cover}
          width={1600}
          height={840}
          sizes="(max-width: 1160px) 92vw, 1080px"
          loading="eager"
          fetchPriority="high"
        />
        <div className="post-body">
          <section className="post-answer" aria-labelledby="resposta-curta">
            <h2 id="resposta-curta">A resposta curta</h2>
            <p>{post.answer}</p>
          </section>
          <nav aria-label="Nesta página" className="post-jump">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            <a href="#perguntas">Perguntas e respostas</a>
          </nav>
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id}>{title}</h2>
              {content}
            </section>
          ))}
          <section aria-labelledby="perguntas" className="post-faq">
            <h2 id="perguntas">Perguntas e respostas</h2>
            {faqs.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </section>
          <section aria-labelledby="fontes" className="post-sources">
            <h2 id="fontes">Fontes</h2>
            <p>Conferidas em {formatDatePt(post.updated)}.</p>
            <ul>{sources.map(({ title, url }) => <li key={url}><a href={url}>{title}</a></li>)}</ul>
          </section>
        </div>
      </article>
      <aside className="wrap post-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">{post.cta}</h2>
          <p>Conecte seu número com um QR code. Sem chave de API da Meta, sem programação e sem limite de respostas.</p>
        </div>
        <GlowCta labels={ptStart} />
      </aside>
      <section className="wrap post-next" aria-labelledby="next-title">
        <h2 id="next-title">Continue lendo</h2>
        <PostCards posts={next} heading="h3" base={blogPt.path} locale={blogPt.lang} />
      </section>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            isPartOf: { "@type": "Blog", "@id": `${site.url}${blogPt.path}#blog`, name: blogPt.title, url: site.url + blogPt.path },
            headline: post.title,
            description: post.description,
            abstract: post.answer,
            image: { "@type": "ImageObject", url: site.url + coverPathPt(post), width: 1600, height: 840 },
            datePublished: post.published,
            dateModified: post.updated,
            author: publisher,
            publisher,
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            citation: sources.map((source) => source.url),
            inLanguage: blogPt.lang,
            isAccessibleForFree: true,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url },
              { "@type": "ListItem", position: 2, name: "Guias", item: site.url + blogPt.path },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
          // Only the answers written as plain text: one with a link in it has no text to give here.
          ...(plainFaqs.length ? [{
            "@type": "FAQPage",
            "@id": `${url}#perguntas`,
            url,
            inLanguage: blogPt.lang,
            isPartOf: { "@id": `${url}#article` },
            mainEntity: plainFaqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }] : []),
        ],
      }} />
    </>
  );
}
