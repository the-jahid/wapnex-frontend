import { Suspense } from "react";
import ConversationThreadPage from "@/components/conversations/ConversationThreadPage";

// ?agent=<id> says the thread was opened from that chat agent's Conversation
// tab, so the page's back arrow returns there rather than to the whole inbox.
type Props = {
  params: Promise<{ conversationId: string }>;
  searchParams: Promise<{ agent?: string | string[] }>;
};

export default function Page(props: Props) {
  return (
    <Suspense>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params, searchParams }: Props) {
  const { conversationId } = await params;
  const { agent } = await searchParams;
  return (
    <ConversationThreadPage
      conversationId={conversationId}
      fromAgentId={typeof agent === "string" && agent ? agent : undefined}
    />
  );
}
