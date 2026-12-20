import { Suspense } from "react";
import ChatAgentsPage from "@/components/chat/ChatAgentsPage";

type Props = { params: Promise<{ agentId: string }> };

export default function Page(props: Props) {
  return (
    <Suspense>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { agentId } = await params;
  return <ChatAgentsPage agentId={agentId} />;
}
