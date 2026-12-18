import { notFound } from "next/navigation";
import { blogs } from "@/lib/blog";

export function getEdition(lang: string) {
  if (lang !== "it" && lang !== "pt-br") notFound();
  return blogs[lang];
}

export function getArticle({ lang, slug }: { lang: string; slug: string }) {
  const edition = getEdition(lang);
  const post = edition.posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return { post, edition };
}
