"use client";

import { useEffect, useRef, useState } from "react";
import { AccountActions, type StartLabels } from "@/components/account-actions";
import { Logo } from "@/components/logo";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  Navbar,
  NavItems,
} from "@/components/ui/resizable-navbar";
import { barNav, nav } from "@/lib/site";

const menuId = "landing-menu";

type NavLink = { href: string; label: string };

/** Pages in another language pass their own links and words; the rest get the English ones. */
export function LandingHeader({ items = nav, barItems = barNav, home, homeHref, login, labels, menu }: {
  items?: readonly NavLink[];
  barItems?: readonly NavLink[];
  home?: string;
  homeHref?: string;
  login?: string;
  labels?: StartLabels;
  menu?: readonly [string, string];
} = {}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      header.current?.querySelector<HTMLButtonElement>(`[aria-controls="${menuId}"]`)?.focus();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header ref={header} className="landing-header">
      <Navbar>
        <NavBody>
          <Logo label={home} href={homeHref} />
          <NavItems items={barItems} />
          <div className="account-actions"><AccountActions login={login} labels={labels} /></div>
        </NavBody>
        <MobileNav>
          <MobileNavHeader>
            <Logo label={home} href={homeHref} onClick={() => setOpen(false)} />
            <div className="account-actions"><AccountActions login={login} labels={labels} /></div>
            <MobileNavToggle isOpen={open} controls={menuId} onClick={() => setOpen(!open)} labels={menu} />
          </MobileNavHeader>
          <MobileNavMenu id={menuId} isOpen={open}>
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-medium hover:bg-emerald-50"
              >
                {item.label}
              </a>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </header>
  );
}
