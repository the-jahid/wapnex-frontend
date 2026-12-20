import { Suspense } from "react";
import PhoneNumbersPage from "@/components/phone-numbers/PhoneNumbersPage";

// One phone number on its own page, the way chat agents and conversation
// threads open. The list page links here when a number is clicked.
type Props = { params: Promise<{ phoneNumberId: string }> };

export default function Page(props: Props) {
  return (
    <Suspense>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { phoneNumberId } = await params;
  return <PhoneNumbersPage phoneNumberId={phoneNumberId} />;
}
