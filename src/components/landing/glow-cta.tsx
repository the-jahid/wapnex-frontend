import { StartLink } from "@/components/account-actions";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

/** The main sign-up button, inside Aceternity's Hover Border Gradient. */
export function GlowCta() {
  return (
    <HoverBorderGradient
      as="div"
      containerClassName="border-emerald-700/30 bg-emerald-950/60 hover:bg-emerald-950/40 p-[2px] shadow-lg shadow-emerald-800/20"
      className="p-0"
    >
      <StartLink className="glow-cta" />
    </HoverBorderGradient>
  );
}
