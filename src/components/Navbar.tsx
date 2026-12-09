"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { NAV, COMPANY } from "@/lib/content";
import { Brand } from "./ui/Brand";
import Button from "./ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/[.86] backdrop-blur-md backdrop-saturate-[1.1] transition-shadow ${
        scrolled ? "border-b border-line shadow-[0_1px_0_rgba(0,0,0,.02)]" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex min-h-[74px] items-center justify-between gap-6">
        <Brand />

        <nav className="mx-auto hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative whitespace-nowrap py-1.5 text-[0.95rem] font-medium text-ink-2 transition-colors hover:text-ink"
            >
              {n.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-brick transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 lg:gap-5">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap font-display text-[1.05rem] font-medium text-ink transition-colors hover:text-brick xl:flex"
          >
            <Phone className="h-[18px] w-[18px] text-brick" strokeWidth={2} />
            {COMPANY.phone}
          </a>

          <Button href="#estimate" className="hidden whitespace-nowrap sm:inline-flex">
            Request Estimate
          </Button>

          <button
            className="inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[3px] border border-line px-[11px] lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span className="h-[1.5px] w-full bg-ink" />
            <span className="h-[1.5px] w-full bg-ink" />
            <span className="h-[1.5px] w-full bg-ink" />
          </button>
        </div>
      </div>

      {/* mobile panel */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[70] flex flex-col bg-paper transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex min-h-[74px] items-center justify-between border-b border-line px-[var(--gutter)]">
          <span className="font-display text-[1.04rem] font-semibold">Dayton Roof &amp; Remodeling</span>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-line"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col overflow-y-auto px-[var(--gutter)] py-3" aria-label="Mobile">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line-soft py-4 font-display text-[1.7rem] font-medium text-ink"
            >
              <span>{n.label}</span>
              <span className="font-body text-[0.7rem] tracking-[0.2em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
            </a>
          ))}
        </nav>
        <div className="mt-auto grid gap-3.5 border-t border-line px-[var(--gutter)] pb-[calc(22px+env(safe-area-inset-bottom))] pt-[22px]">
          <a href={COMPANY.phoneHref} className="flex items-center gap-[0.5em] font-display text-[1.4rem]">
            <Phone className="h-[18px] w-[18px] text-brick" strokeWidth={2} />
            {COMPANY.phone}
          </a>
          <Button href="#estimate" className="w-full justify-center">
            Request a Free Estimate
          </Button>
        </div>
      </div>
    </header>
  );
}
