import { LocalBlogIndex, localIndexMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { blogNg, faqsNg, postsNg } from "@/lib/blog-ng";

export const metadata = localIndexMetadata(blogNg);

export default function NigerianBlogPage() {
  return (
    <LocalBlogIndex blog={blogNg} posts={postsNg} faq={{ title: "Free WhatsApp AI chatbot in Nigeria: questions and answers", items: faqsNg }}>
      <p>
        Prices checked on 29 December 2026: <a href="https://dmly.io/ng/pricing/">DMly</a>,{" "}
        <a href="https://edubeta.net.ng/whatsapp-chatbot-for-business-nigeria/">Edubeta</a> and{" "}
        <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">Meta</a>. WhatsApp use:{" "}
        <a href="https://assets.kpmg.com/content/dam/kpmgsites/ng/pdf/2026/09/Nigeria%20Smartphone%20Study%20-%20Orange%20Group%20and%20KPMG.pdf.coredownload.inline.pdf">KPMG
        and Orange Group, Nigeria Smartphone Study (PDF)</a>.
      </p>
    </LocalBlogIndex>
  );
}
