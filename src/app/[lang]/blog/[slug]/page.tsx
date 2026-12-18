import { BlogArticle, type Section } from "@/app/blog/article";
import { blogMetadata } from "@/app/blog/metadata";
import { italianArticles } from "@/app/blog/_articles/it";
import { brazilianArticles } from "@/app/blog/_articles/pt-br";
import { getArticle, getEdition } from "../edition";

const articles = {
  ...italianArticles,
  ...brazilianArticles,
} satisfies Record<ReturnType<typeof getArticle>["post"]["slug"], Section[]>;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return getEdition(params.lang).posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { post, edition } = getArticle(await params);
  return blogMetadata(post, edition);
}

export default async function RegionalPost({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { post, edition } = getArticle(await params);
  return <BlogArticle post={post} edition={edition} sections={articles[post.slug]} />;
}
