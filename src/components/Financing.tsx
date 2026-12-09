import { Check } from "lucide-react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { COMPANY } from "@/lib/content";

const POINTS = [
  { b: "Financing options available", s: "Discussed openly as part of your estimate." },
  { b: "Free written estimate first", s: "Know the full scope before any decision." },
  { b: "No-pressure consultation", s: "You choose the path that fits your household." },
];

export default function Financing() {
  return (
    <section id="financing" className="section bg-paper" aria-labelledby="fin-h">
      <Container>
        <Reveal className="grid gap-9 bg-slate p-[clamp(32px,5vw,64px)] text-paper md:grid-cols-[1.1fr_.9fr] md:items-center md:gap-16">
          <div>
            <span className="eyebrow eyebrow-rose">Financing</span>
            <h2 id="fin-h" className="mt-4 max-w-[18ch] text-f4 text-paper">
              A new roof shouldn&apos;t have to wait for the right month.
            </h2>
            <p className="mt-[18px] max-w-[52ch] text-paper/80">
              Dayton Roof &amp; Remodeling offers financing options so essential exterior work can fit your
              budget. We&apos;ll walk you through what&apos;s available during your free estimate — no
              obligation, no pressure.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button href="#estimate">Ask About Financing</Button>
              <Button href={COMPANY.phoneHref} variant="light">
                Call {COMPANY.phone}
              </Button>
            </div>
          </div>
          <ul className="grid content-center gap-3.5">
            {POINTS.map((p) => (
              <li key={p.b} className="flex items-start gap-3.5 border-b border-line-dark pb-3.5 last:border-0 last:pb-0">
                <Check className="mt-[3px] h-5 w-5 flex-none text-brick-soft" strokeWidth={1.8} />
                <span>
                  <b className="font-display text-f0 font-medium">{p.b}</b>
                  <span className="mt-0.5 block text-f1 text-paper/60">{p.s}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-4 max-w-[70ch] text-[0.72rem] text-muted">
          Specific financing terms, rates and approval are determined by the company and its financing
          partners. No terms are implied here.
        </p>
      </Container>
    </section>
  );
}
