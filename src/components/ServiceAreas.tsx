import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import { AREAS } from "@/lib/content";

export default function ServiceAreas() {
  return (
    <section id="areas" className="section bg-paper-2" aria-labelledby="area-h">
      <Container className="grid items-start gap-11 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <Reveal>
          <span className="font-display text-f1 tracking-[0.2em] text-muted">07 — Where We Work</span>
          <h2 id="area-h" className="mt-3.5 text-f4">
            Proudly serving Dayton &amp; the Miami Valley.
          </h2>
          <p className="mt-4 max-w-[46ch] text-f2 leading-[1.5] text-ink-2">
            Our service area is centered on Dayton, Ohio, and reaches communities throughout the surrounding
            Miami Valley.
          </p>
          <div className="mt-6 flex flex-col gap-0.5">
            <span className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Headquarters
            </span>
            <b className="font-display text-f2 font-medium">Dayton, Ohio</b>
          </div>
        </Reveal>

        <Reveal
          as="div"
          className="[column-gap:28px] sm:[column-count:3] [column-count:2]"
          aria-label="Communities served across the Miami Valley"
        >
          {AREAS.map((city, i) => (
            <div
              key={city}
              className={`flex items-center gap-2.5 break-inside-avoid border-b border-line py-[11px] ${
                i === 0 ? "font-semibold text-ink" : "text-ink-2"
              }`}
            >
              <span className="h-[5px] w-[5px] flex-none bg-brick" />
              {city}
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
