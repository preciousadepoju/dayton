import { COMPANY } from "@/lib/content";

export function LogoMark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="2"
        fill={onDark ? "rgba(246,242,236,.04)" : "#16181B"}
        stroke={onDark ? "rgba(246,242,236,.2)" : "none"}
      />
      <path d="M24 10 38 21v2H10v-2L24 10Z" fill="#8E2A22" />
      <path d="M13 24h22v14H13z" fill="none" stroke="#F3F2EF" strokeWidth="1.6" />
      <path d="M21 38v-7h6v7" fill="none" stroke="#F3F2EF" strokeWidth="1.6" />
    </svg>
  );
}

export function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <a href="#top" className="flex flex-none items-center gap-3" aria-label={`${COMPANY.name} home`}>
      <LogoMark className="h-10 w-10 flex-none" onDark={onDark} />
      <span className="flex flex-col leading-none">
        <b className={`font-display text-[1.04rem] font-semibold -tracking-[0.01em] ${onDark ? "text-paper" : "text-ink"}`}>
          {COMPANY.shortName}
        </b>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${onDark ? "text-paper/50" : "text-muted"}`}>
          &amp; Remodeling · Est. 1947
        </span>
      </span>
    </a>
  );
}
