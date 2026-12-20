import { Icon } from "@/components/icon";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { useCases } from "@/lib/site";

export function UseCaseCards() {
  return (
    <InfiniteMovingCards
      speed="slow"
      items={useCases.map(({ icon, title, text }) => ({
        icon: <span className="bento-icon"><Icon name={icon} className="size-5" /></span>,
        title,
        text,
      }))}
    />
  );
}
