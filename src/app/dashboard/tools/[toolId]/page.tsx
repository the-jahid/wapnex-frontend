import { Suspense } from "react";
import ToolsPage from "@/components/tools/ToolsPage";

// One tool on its own page. The list page links here when a tool is clicked.
// ToolsPage reads search params, which needs a Suspense boundary in a
// production build.
type Props = { params: Promise<{ toolId: string }> };

export default function Page(props: Props) {
  return (
    <Suspense>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { toolId } = await params;
  return <ToolsPage toolId={toolId} />;
}
