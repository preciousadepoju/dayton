import { ArrowRight, Check, Home, Droplets, LayoutGrid, Building2 } from "lucide-react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import Photo from "./ui/Photo";
import SectionHeader from "./ui/SectionHeader";
import { SECONDARY_SERVICES } from "@/lib/content";

const LIST_ICONS = [Home, Droplets, LayoutGrid, Building2];

export default function Services() {
  return (
    <section id="services" className="section bg-paper" aria-labelledby="svc-h">
      <Container>
        <SectionHeader
          num="02 — Services"
          titleId="svc-h"
          title="Complete exterior protection, from the ridge line down."
          lead="We do it all — roofing, siding, gutters, windows and doors — for both homeowners and commercial properties across the region."
        />

        {/* flagship feature */}
        <Reveal className="grid border border-line bg-paper md:grid-cols-[1.05fr_.95fr]">
          <Photo
            src="/images/roofing.jpg"
            alt="Representative photograph of a residential home exterior and roofline"
            className="min-h-[300px] md:min-h-[440px]"
            priority
          />
          <div className="flex flex-col justify-center gap-[18px] p-[clamp(28px,4vw,52px)]">
            <span className="text-f1 font-semibold uppercase tracking-[0.16em] text-brick">
              Flagship service
            </span>
            <h3 className="text-f3">Residential &amp; Commercial Roofing</h3>
            <p className="max-w-[52ch] text-ink-2">
              Full roof replacement, repair and re-roofing for houses, apartments and commercial buildings
              — installed to manufacturer specification so the warranty actually holds.
            </p>
            <ul className="mt-1 grid gap-2.5">
              {[
                "Asphalt shingle, metal & flat commercial systems",
                "Storm & leak repair with free written assessment",
                "White-glove clean-up on every job",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-f1 text-ink-2">
                  <Check className="mt-[3px] h-4 w-4 flex-none text-brick" strokeWidth={2} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <a href="#estimate" className="linkarrow text-ink">
                Get a roofing estimate
                <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* secondary services as editorial rows (not generic cards) */}
        <Reveal as="div" className="mt-[18px] border border-t-0 border-line">
          {SECONDARY_SERVICES.map((s, i) => {
            const Ico = LIST_ICONS[i];
            return (
              <div
                key={s.num}
                className="group grid items-center gap-1.5 border-t border-line px-[clamp(20px,3vw,34px)] py-[26px] transition-colors hover:bg-ink hover:text-paper md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-[30px]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="w-[2.4em] flex-none font-display text-f1 tracking-[0.1em] text-muted group-hover:text-paper/60">
                    {s.num}
                  </span>
                  <span className="flex items-center gap-3 font-display text-f2 font-medium">
                    <Ico className="h-5 w-5 text-brick group-hover:text-brick-soft" strokeWidth={1.7} />
                    {s.name}
                  </span>
                </div>
                <p className="max-w-[70ch] pl-[calc(2.4em+16px)] text-f1 text-ink-2 group-hover:text-paper/70 md:pl-0">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
