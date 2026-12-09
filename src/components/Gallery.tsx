import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import Photo from "./ui/Photo";
import SectionHeader from "./ui/SectionHeader";
import { GALLERY } from "@/lib/content";

function spanClass(span: string) {
  if (span === "tall") return "md:row-span-2";
  if (span === "wide") return "md:col-span-2";
  return "";
}

export default function Gallery() {
  return (
    <section id="work" className="section bg-paper-2" aria-labelledby="work-h">
      <Container>
        <SectionHeader
          num="05 — Our Work"
          titleId="work-h"
          title="The kind of exteriors we build."
          lead="A look at the residential and commercial work we take on across the Miami Valley."
        />

        <Reveal className="grid auto-rows-[220px] grid-cols-2 gap-2.5 md:auto-rows-[1fr] md:grid-cols-4">
          {GALLERY.map((g) => (
            <figure key={g.src} className={`group relative ${spanClass(g.span)}`}>
              <Photo src={g.src} alt={g.alt} className="h-full w-full" imgClassName="group-hover:scale-[1.045]" />
              <figcaption
                className="absolute inset-x-0 bottom-0 z-[4] flex items-center justify-between gap-2.5 p-[18px] text-f1 text-paper"
                style={{ background: "linear-gradient(0deg,rgba(14,15,17,.82),transparent)" }}
              >
                <b className="font-semibold">{g.label}</b>
                <span className="text-[0.72rem] uppercase tracking-[0.14em] opacity-75">Representative</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <p className="mt-[22px] max-w-[70ch] text-f1 text-muted">
          Imagery shown is representative of our service categories. Photographs of completed Dayton Roof
          &amp; Remodeling projects would be featured here in the full build, with the company&apos;s
          authorization.
        </p>
      </Container>
    </section>
  );
}
