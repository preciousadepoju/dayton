import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/content";

export default function UtilityBar() {
  return (
    <div className="bg-ink text-paper text-f1">
      <div className="shell flex min-h-[42px] flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-1">
          <a href={COMPANY.phoneHref} className="inline-flex items-center gap-[0.5em] opacity-90 transition-opacity hover:opacity-100">
            <Phone className="h-3.5 w-3.5 flex-none text-brick-soft" strokeWidth={2} />
            <b>{COMPANY.phone}</b>
          </a>
          <span className="h-1 w-1 rounded-full bg-brick" aria-hidden="true" />
          <span className="opacity-60">Free, no-obligation estimates</span>
        </div>
        <div className="hidden flex-wrap items-center gap-x-[22px] gap-y-1 sm:flex">
          <span>Serving {COMPANY.region}</span>
          <span className="h-1 w-1 rounded-full bg-brick" aria-hidden="true" />
          <span className="opacity-60">Family-operated since 1947</span>
        </div>
      </div>
    </div>
  );
}
