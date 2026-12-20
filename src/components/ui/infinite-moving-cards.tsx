import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const durations = { fast: "20s", normal: "40s", slow: "80s" };

/**
 * Aceternity's Infinite Moving Cards. The original cloned its items in the DOM
 * after load; here the second, looping set is rendered up front and hidden from
 * assistive technology. `animate-scroll` is defined in landing.css.
 */
export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: { icon?: ReactNode; title: string; text: string }[];
  direction?: "left" | "right";
  speed?: keyof typeof durations;
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const renderItems = (duplicate: boolean) =>
    items.map((item) => (
      <li
        key={`${item.title}${duplicate}`}
        aria-hidden={duplicate || undefined}
        className="moving-card relative w-[300px] max-w-full shrink-0 rounded-2xl border border-emerald-100 bg-linear-to-b from-white to-emerald-50/70 px-6 py-6 md:w-[380px]"
      >
        {item.icon}
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </li>
    ));

  return (
    <div
      style={{
        "--animation-duration": durations[speed],
        "--animation-direction": direction === "left" ? "normal" : "reverse",
      } as CSSProperties}
      className={cn(
        "scroller relative z-20 overflow-hidden mask-[linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className,
      )}
    >
      <ul
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {renderItems(false)}
        {renderItems(true)}
      </ul>
    </div>
  );
};
