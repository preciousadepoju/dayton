import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import Photo from "./ui/Photo";

const SIGNALS = [
  { b: "Since 1947", s: "Established & family-operated" },
  { b: "Dayton's oldest", s: "Longest-operating local roofer" },
  { b: "Residential & commercial", s: "Homeowners · property managers" },
];

export default function History() {
  return (
    <section id="history" className="section overflow-hidden bg-slate text-paper" aria-labelledby="hist-h">
      <Container className="grid items-center gap-11 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <Reveal className="relative">
          <Photo
            src="/images/history.jpg"
            alt="Representative photograph of a well-kept home exterior"
            className="aspect-[4/5]"
          />
          <div className="absolute -bottom-px -left-px z-[5] max-w-[72%] bg-brick px-[26px] py-5 text-brick-ink">
            <div className="font-display text-f4 font-semibold leading-none">1947</div>
            <div className="mt-1.5 text-f1 opacity-90">
              The year we first put a roof over a Dayton family — and we never stopped.
            </div>
          </div>
        </Reveal>

        <Reveal>
          <span className="eyebrow eyebrow-rose">Our Story</span>
          <h2 id="hist-h" className="mt-5 text-f4 text-paper">
            More than seven decades on the same handshake.
          </h2>
          <p className="mt-5 max-w-[58ch] text-paper/80">
            Dayton Roof &amp; Remodeling has served neighbors and local businesses throughout Dayton and the
            Miami Valley for over seventy years. In an industry crowded with here-today contractors and
            out-of-town storm chasers, we are the longest-operating local roofing company in the city.
          </p>
          <p className="mt-4 max-w-[58ch] text-paper/80">
            That longevity isn&apos;t an accident. It&apos;s the result of courteous service from
            fully-trained professionals, manufacturer-level certification, and a simple promise: do the job
            right, clean up after ourselves, and treat your property like our own.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-[30px] border-t border-line-dark pt-[26px]">
            {SIGNALS.map((s) => (
              <div key={s.b} className="flex flex-col gap-0.5">
                <b className="font-display text-f3 font-medium">{s.b}</b>
                <span className="text-f1 text-paper/60">{s.s}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
