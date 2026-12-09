"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function DemoFlag() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  return (
    <aside
      role="note"
      className="fixed bottom-3.5 left-3.5 z-[90] flex max-w-[min(92vw,420px)] items-center gap-3 rounded-[3px] border border-line-dark bg-ink/95 px-3 py-2.5 pl-3.5 text-[0.74rem] leading-[1.4] text-paper shadow-[0_10px_30px_rgba(0,0,0,.25)] backdrop-blur"
    >
      <span
        className="h-[7px] w-[7px] flex-none rounded-full bg-brick-soft shadow-[0_0_0_4px_rgba(231,180,172,.18)]"
        aria-hidden="true"
      />
      <span>
        <b className="font-semibold">Unofficial website redesign concept by AXEL.</b> Created for
        demonstration purposes only.
      </span>
      <button
        onClick={() => setHidden(true)}
        aria-label="Dismiss notice"
        className="ml-0.5 inline-flex h-[22px] w-[22px] flex-none items-center justify-center rounded-[3px] text-paper/60 hover:bg-white/10 hover:text-paper"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}
