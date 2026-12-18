import { notFound } from "next/navigation";
import { findPost, posts, type EnglishPost } from "@/lib/blog";
import { cleaning } from "../_articles/cleaning";
import { comparison } from "../_articles/comparison";
import { dealerships } from "../_articles/dealerships";
import { dental } from "../_articles/dental";
import { ecommerce } from "../_articles/ecommerce";
import { education } from "../_articles/education";
import { florists } from "../_articles/florists";
import { gyms } from "../_articles/gyms";
import { hotels } from "../_articles/hotels";
import { messages } from "../_articles/messages";
import { realEstate } from "../_articles/real-estate";
import { restaurants } from "../_articles/restaurants";
import { salons } from "../_articles/salons";
import { setup } from "../_articles/setup";
import { training } from "../_articles/training";
import { BlogArticle, type Section } from "../article";
import { blogMetadata } from "../metadata";

const articles = {
  "whatsapp-appointment-booking-for-salons": salons,
  "whatsapp-chatbot-for-restaurants": restaurants,
  "whatsapp-chatbot-for-real-estate": realEstate,
  "whatsapp-chatbot-for-dental-clinics": dental,
  "whatsapp-chatbot-for-hotels": hotels,
  "whatsapp-chatbot-for-car-dealerships": dealerships,
  "whatsapp-chatbot-for-education": education,
  "whatsapp-chatbot-for-gyms": gyms,
  "whatsapp-chatbot-for-cleaning-services": cleaning,
  "whatsapp-chatbot-for-florists": florists,
  "free-whatsapp-ai-chatbot-without-api": setup,
  "whatsapp-business-auto-reply-messages": messages,
  "wapnex-vs-whatsapp-business-app-and-api": comparison,
  "train-whatsapp-chatbot-on-business-faqs": training,
  "whatsapp-chatbot-for-ecommerce": ecommerce,
} satisfies Record<EnglishPost["slug"], Section[]>;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) return { title: "Guide not found", robots: { index: false }, alternates: null };
  return blogMetadata(post);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return <BlogArticle post={post} sections={articles[post.slug]} />;
}
