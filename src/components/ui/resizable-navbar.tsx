"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Aceternity's Resizable Navbar: full width at the top of the page, then a
 * floating pill once scrolled. Adapted to hold six links beside the account
 * actions, and to give the mobile menu a real, labelled button.
 */
const floatingShadow =
  "0 0 24px rgba(16, 43, 36, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(16, 43, 36, 0.05), 0 0 4px rgba(16, 43, 36, 0.08), 0 16px 68px rgba(16, 43, 36, 0.06)";
const spring = { type: "spring", stiffness: 200, damping: 50 } as const;

type BarProps = { children: React.ReactNode; className?: string; visible?: boolean };

export const Navbar = ({ children, className }: Omit<BarProps, "visible">) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => setVisible(latest > 100));

  return (
    <div className={cn("sticky inset-x-0 top-0 z-40 w-full", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ visible?: boolean }>, { visible })
          : child,
      )}
    </div>
  );
};

export const NavBody = ({ children, className, visible }: BarProps) => (
  <motion.div
    initial={false}
    animate={{
      backdropFilter: visible ? "blur(12px)" : "blur(0px)",
      boxShadow: visible ? floatingShadow : "0 0 0 rgba(16, 43, 36, 0)",
      width: visible ? "74%" : "100%",
      y: visible ? 12 : 0,
    }}
    transition={spring}
    style={{ minWidth: "min(970px, 100%)" }}
    className={cn(
      "relative z-60 mx-auto hidden max-w-[min(1240px,calc(92%+40px))] flex-row items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-colors lg:flex",
      visible ? "bg-white/85" : "bg-transparent",
      className,
    )}
  >
    {children}
  </motion.div>
);

export const NavItems = ({ items, className, onItemClick }: {
  items: readonly { label: string; href: string }[];
  className?: string;
  onItemClick?: () => void;
}) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
      className={cn("flex flex-row items-center justify-center text-[15px] font-medium", className)}
    >
      {items.map((item, idx) => (
        <a
          key={item.href}
          href={item.href}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-3 py-2 whitespace-nowrap text-[#33463f] hover:text-green"
        >
          {hovered === idx && (
            <motion.span layoutId="nav-hovered" className="absolute inset-0 rounded-full bg-emerald-100/80" />
          )}
          <span className="relative z-20">{item.label}</span>
        </a>
      ))}
    </nav>
  );
};

export const MobileNav = ({ children, className, visible }: BarProps) => (
  <motion.div
    initial={false}
    animate={{
      backdropFilter: visible ? "blur(12px)" : "blur(0px)",
      boxShadow: visible ? floatingShadow : "0 0 0 rgba(16, 43, 36, 0)",
      y: visible ? 10 : 0,
    }}
    transition={spring}
    className={cn(
      "relative z-50 mx-auto flex w-full max-w-[calc(100vw-1.25rem)] flex-col items-center justify-between rounded-3xl px-2.5 py-2.5 transition-colors lg:hidden",
      visible ? "bg-white/90" : "bg-transparent",
      className,
    )}
  >
    {children}
  </motion.div>
);

export const MobileNavHeader = ({ children, className }: Omit<BarProps, "visible">) => (
  <div className={cn("flex w-full flex-row items-center justify-between", className)}>{children}</div>
);

export const MobileNavMenu = ({ id, children, className, isOpen }: {
  id: string;
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.nav
        id={id}
        aria-label="Main"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18 }}
        style={{ boxShadow: floatingShadow }}
        className={cn(
          "absolute inset-x-0 top-[calc(100%+8px)] z-50 flex w-full flex-col rounded-3xl bg-white p-3",
          className,
        )}
      >
        {children}
      </motion.nav>
    )}
  </AnimatePresence>
);

export const MobileNavToggle = ({ isOpen, controls, onClick, labels = ["Open navigation", "Close navigation"] }: {
  isOpen: boolean;
  controls: string;
  onClick: () => void;
  /** Open, then close. */
  labels?: readonly [string, string];
}) => {
  const Icon = isOpen ? IconX : IconMenu2;
  return (
    <button
      type="button"
      aria-label={isOpen ? labels[1] : labels[0]}
      aria-expanded={isOpen}
      aria-controls={controls}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full hover:bg-emerald-100/80"
    >
      <Icon aria-hidden="true" />
    </button>
  );
};
