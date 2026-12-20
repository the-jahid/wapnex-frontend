import {
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  Gift,
  GraduationCap,
  Hand,
  KeyRound,
  Languages,
  Mic,
  Paperclip,
  Plane,
  Plug,
  Send,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Stethoscope,
  Users,
  UtensilsCrossed,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

const icons = {
  key: KeyRound,
  gift: Gift,
  wand: WandSparkles,
  book: BookOpen,
  clock: Clock,
  phone: Smartphone,
  languages: Languages,
  hand: Hand,
  orders: ShoppingCart,
  voice: Mic,
  files: Paperclip,
  followUp: Send,
  groups: Users,
  plug: Plug,
  store: ShoppingBag,
  utensils: UtensilsCrossed,
  clinic: Stethoscope,
  building: Building2,
  sparkles: Sparkles,
  graduation: GraduationCap,
  plane: Plane,
  briefcase: Briefcase,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={1.8} />;
}
