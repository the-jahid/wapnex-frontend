import { Suspense } from "react";
import KnowledgeBasePage from "@/components/knowledge-base/KnowledgeBasePage";

// One knowledge base on its own page. The list page links here when a base
// is clicked.
type Props = { params: Promise<{ knowledgeBaseId: string }> };

export default function Page(props: Props) {
  return (
    <Suspense>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { knowledgeBaseId } = await params;
  return <KnowledgeBasePage knowledgeBaseId={knowledgeBaseId} />;
}
