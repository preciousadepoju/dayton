import { Star } from "lucide-react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";

const SAMPLE = [
  "Verified customer reviews from Google, BBB and Yelp would appear in this space in the live website.",
  "We pull your real ratings directly from the platforms you already use — never invented, always current.",
  "A dedicated reviews page already exists on the current site; the redesign surfaces it where buyers decide.",
];

const PLATFORMS = [
  { name: "Google", href: "https://www.google.com/search?q=Dayton+Roof+%26+Remodeling+reviews" },
  { name: "BBB", href: "https://www.bbb.org/" },
  { name: "Yelp", href: "https://www.yelp.com/" },
  { name: "HomeAdvisor", href: "https://www.homeadvisor.com/" },
];

function Stars() {
  return (
    <div className="flex gap-[3px] text-brick-soft" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="section bg-ink text-paper" aria-labelledby="rev-h">
      <Container>
        <Reveal className="mb-[46px] grid gap-4">
          <span className="eyebrow eyebrow-rose">Customer Reviews</span>
          <h2 id="rev-h" className="max-w-[22ch] text-f4 text-paper">
            A reputation built one roof at a time.
          </h2>
        </Reveal>

        <Reveal className="grid gap-4 md:grid-cols-3" aria-label="Sample review layout">
          {SAMPLE.map((q, i) => (
            <div
              key={i}
              className="flex flex-col gap-[18px] border border-line-dark bg-white/[.015] p-7"
            >
              <Stars />
              <p className="font-display text-f2 leading-[1.4] text-paper">{q}</p>
              <span className="mt-auto text-[0.7rem] uppercase tracking-[0.12em] text-paper/40">
                Sample layout · live reviews integrated
              </span>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-[34px] flex flex-wrap items-center justify-between gap-x-[30px] gap-y-4 border-t border-line-dark pt-[30px]">
          <span className="text-f1 text-paper/60">
            Read genuine reviews on the platforms the company already uses:
          </span>
          <div className="flex flex-wrap gap-3">
            {PLATFORMS.map((p) => (
              <a
                key={p.name}
                href={p.href}
                rel="noopener noreferrer"
                target="_blank"
                className="inline-flex items-center gap-[9px] rounded-[3px] border border-line-dark px-4 py-[11px] text-f1 text-paper/80 transition-colors hover:border-paper hover:text-paper"
              >
                <Star className="h-4 w-4 fill-brick-soft text-brick-soft" strokeWidth={0} />
                {p.name}
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
