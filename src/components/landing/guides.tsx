import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { blog, postPath, posts } from "@/lib/blog";
import { blogEs } from "@/lib/blog-es";
import { blogMx } from "@/lib/blog-mx";
import { blogNg } from "@/lib/blog-ng";
import { blogPt } from "@/lib/blog-pt";
import { freeTools, toolPath, toolsIndex } from "@/lib/free-tools";

const otherBlogs = [blogNg, blogMx, blogEs, blogPt];

/** Links every post and every blog from the home page, where search engines, AI crawlers and visitors start. */
export function Guides() {
  return (
    <GuideList
      eyebrow="Blog"
      title="WhatsApp AI guides"
      intro="Short answers first, then the steps, prices and sources."
      all={{ href: blog.path, label: "All guides" }}
      items={posts.map((post) => ({ href: postPath(post), title: post.title, description: post.description }))}
    >
      <nav aria-label="Guides by country" className="guides-languages">
        {otherBlogs.map(({ path, lang, title }) => (
          <Link key={path} href={path} hrefLang={lang} lang={lang}>{title}</Link>
        ))}
      </nav>
    </GuideList>
  );
}

/** The free tools, for visitors who aren't ready for a chatbot yet. */
export function FreeTools() {
  return (
    <GuideList
      id="tools"
      eyebrow="Free tools"
      title="Free WhatsApp tools"
      intro="Help customers reach you on WhatsApp. No sign-up needed."
      all={{ href: toolsIndex.path, label: "All tools" }}
      items={freeTools.map((tool) => ({ href: toolPath(tool), title: tool.name, description: tool.intro }))}
    />
  );
}

export function GuideList({ id = "guides", eyebrow, title, intro, all, items, children }: {
  id?: string;
  eyebrow: string;
  title: string;
  intro: string;
  all: { href: string; label: string };
  items: readonly { href: string; title: string; description: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section wrap guides">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="intro">{intro}</p>
        <Link href={all.href} className="guides-all">{all.label} <ArrowRight size={18} aria-hidden="true" /></Link>
        {children}
      </div>
      <ul>
        {items.map(({ href, title, description }) => (
          <li key={href}>
            <h3><Link href={href}>{title}</Link></h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
