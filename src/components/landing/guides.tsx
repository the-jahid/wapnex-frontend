import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { blog, postPath, posts } from "@/lib/blog";
import { blogEs } from "@/lib/blog-es";
import { blogMx } from "@/lib/blog-mx";
import { blogPt } from "@/lib/blog-pt";

const otherLanguages = [blogMx, blogEs, blogPt];

/** Links every post and every blog from the home page, where search engines, AI crawlers and visitors start. */
export function Guides() {
  return (
    <section id="guides" aria-labelledby="guides-title" className="section wrap guides">
      <div>
        <p className="eyebrow">Blog</p>
        <h2 id="guides-title">WhatsApp AI guides</h2>
        <p className="intro">Short answers first, then the steps, prices and sources.</p>
        <Link href={blog.path} className="guides-all">All guides <ArrowRight size={18} aria-hidden="true" /></Link>
        <nav aria-label="Guides in other languages" className="guides-languages">
          {otherLanguages.map(({ path, lang, title }) => (
            <Link key={path} href={path} hrefLang={lang} lang={lang}>{title}</Link>
          ))}
        </nav>
      </div>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <h3><Link href={postPath(post)}>{post.title}</Link></h3>
            <p>{post.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
