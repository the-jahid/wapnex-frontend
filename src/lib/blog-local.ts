import type { StartLabels } from "@/components/account-actions";

/** A guide in a language other than English, the same facts as a post in src/lib/blog.ts. */
export type LocalPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  answer: string;
  category: string;
  published: string;
  updated: string;
  cover: string;
  cta: string;
  /** The searches the post answers. */
  keywords: readonly string[];
};

/** A blog in another language: its address, and the words its pages put around the guides. */
export type LocalBlog = {
  /** The home page in the same language. */
  home: string;
  path: string;
  lang: string;
  ogLocale: string;
  title: string;
  description: string;
  start: StartLabels;
  words: {
    eyebrow: string;
    intro: string;
    inEnglish: string;
    breadcrumb: string;
    guides: string;
    byline: string;
    updated: string;
    onThisPage: string;
    /** The heading of each fixed section, and the id its links use. */
    answer: { id: string; title: string };
    faq: { id: string; title: string };
    sources: { id: string; title: string };
    checked: string;
    cta: string;
    next: string;
    notFound: string;
  };
};

export const localPostPath = (blog: LocalBlog, post: LocalPost) => `${blog.path}/${post.slug}`;
/** 1600 × 840, also the picture shown when the post is shared. */
export const localCoverPath = (blog: LocalBlog, post: LocalPost) => `${localPostPath(blog, post)}.jpg`;
