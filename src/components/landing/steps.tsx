import { Check, CheckCheck, QrCode, Store } from "lucide-react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { steps } from "@/lib/site";

function StepPreview({ step }: { step: number }) {
  return (
    <div className="step-art" aria-hidden="true">
      {step === 0 && (
        <div className="step-card">
          <span className="step-symbol"><Store size={22} /></span>
          <div>Sweet Crumbs Bakery<small>Friendly · Helpful</small></div>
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
          <span>Can I order for tomorrow?</span>
          <span>Yes! What time works for you? <CheckCheck size={15} color="#2385bc" /></span>
        </div>
      )}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps grid gap-6 md:grid-cols-3 lg:gap-7">
      {steps.map((step, i) => (
        <li key={step.title}>
          <CardContainer containerClassName="h-full py-0" className="h-full w-full">
            <CardBody className="step-3d h-full w-full">
              <CardItem translateZ={60} className="w-full"><StepPreview step={i} /></CardItem>
              <CardItem as="h3" translateZ={40} className="w-full"><span>0{i + 1}.</span> {step.title}</CardItem>
              <CardItem as="p" translateZ={25} className="w-full">{step.text}</CardItem>
            </CardBody>
          </CardContainer>
        </li>
      ))}
    </ol>
  );
}
