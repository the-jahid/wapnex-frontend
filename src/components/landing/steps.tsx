import { Check, CheckCheck, QrCode, Store } from "lucide-react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { steps } from "@/lib/site";

/** The made-up words in the three small pictures. */
export type StepSample = { shop: string; tone: string; question: string; answer: string };

const english: StepSample = {
  shop: "Sweet Crumbs Bakery",
  tone: "Friendly · Helpful",
  question: "Can I order for tomorrow?",
  answer: "Yes! What time works for you?",
};

function StepPreview({ step, sample }: { step: number; sample: StepSample }) {
  return (
    <div className="step-art" aria-hidden="true">
      {step === 0 && (
        <div className="step-card">
          <span className="step-symbol"><Store size={22} /></span>
          <div>{sample.shop}<small>{sample.tone}</small></div>
          <Check size={18} color="var(--green)" />
        </div>
      )}
      {step === 1 && (
        <div className="qr-preview">
          <QrCode size={72} strokeWidth={1.6} />
          <div className="scan-line" />
        </div>
      )}
      {step === 2 && (
        <div className="step-chat">
          <span>{sample.question}</span>
          <span>{sample.answer} <CheckCheck size={15} color="#2385bc" /></span>
        </div>
      )}
    </div>
  );
}

export function Steps({ items = steps, sample = english }: {
  items?: readonly { title: string; text: string }[];
  sample?: StepSample;
}) {
  return (
    <ol className="steps grid gap-6 md:grid-cols-3 lg:gap-7">
      {items.map((step, i) => (
        <li key={step.title}>
          <CardContainer containerClassName="h-full py-0" className="h-full w-full">
            <CardBody className="step-3d h-full w-full">
              <CardItem translateZ={60} className="w-full"><StepPreview step={i} sample={sample} /></CardItem>
              <CardItem as="h3" translateZ={40} className="w-full"><span>0{i + 1}.</span> {step.title}</CardItem>
              <CardItem as="p" translateZ={25} className="w-full">{step.text}</CardItem>
            </CardBody>
          </CardContainer>
        </li>
      ))}
    </ol>
  );
}
