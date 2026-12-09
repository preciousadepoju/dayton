import { ArrowRight, ShieldCheck, Shield, Award, CheckCircle2 } from "lucide-react";
import Photo from "./ui/Photo";
import Button from "./ui/Button";

const TRUST = [
  { icon: ShieldCheck, b: "CertainTeed", cap: "Master Shingle Applicator" },
  { icon: Shield, b: "NRCA Member", cap: "Natl. Roofing Contractors Assn." },
  { icon: Award, b: "BBB Accredited", cap: "Better Business Bureau" },
  { icon: CheckCircle2, b: "HomeAdvisor", cap: "Screened & Approved" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper" aria-label="Introduction">
      <Photo
        src="/images/hero.jpg"
        alt=""
        priority
        className="absolute inset-0"
        imgClassName="saturate-[.92] contrast-[1.02]"
      />
      <div
        className="absolute inset-0 z-[3]"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg,rgba(14,15,17,.92) 0%,rgba(14,15,17,.72) 42%,rgba(14,15,17,.30) 78%,rgba(14,15,17,.42) 100%),linear-gradient(0deg,rgba(14,15,17,.6),transparent 40%)",
        }}
      />

      <div className="shell relative z-[4]">
        <div className="max-w-[60ch] py-[clamp(70px,11vw,130px)]">
          <span className="mb-6 inline-flex items-center gap-3 text-f1 font-semibold uppercase tracking-[0.2em] text-paper/70">
            <span className="h-[1.5px] w-[34px] bg-brick" />
            Trusted in the Miami Valley since 1947
          </span>
          <h1 className="text-f6 font-medium -tracking-[0.02em]">
            Protecting Dayton homes &amp; businesses{" "}
            <em className="italic font-normal text-brick-soft">since 1947.</em>
          </h1>
          <p className="mt-6 max-w-[48ch] text-f2 leading-[1.5] text-paper/80">
            Roofing, siding, gutters, windows and doors — installed by CertainTeed-certified craftsmen and
            backed by more than seven decades of local reputation.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button href="#estimate" size="lg">
              Request a Free Estimate
              <ArrowRight className="h-[17px] w-[17px]" strokeWidth={2} />
            </Button>
            <Button href="#services" variant="light" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-[4] border-t border-line-dark">
        <div className="shell flex flex-wrap items-center gap-x-10 gap-y-3 py-[22px]">
          {TRUST.map((t) => (
            <div key={t.b} className="flex items-center gap-[11px] text-f1 text-paper/80">
              <t.icon className="h-5 w-5 flex-none text-brick-soft" strokeWidth={1.7} />
              <span>
                <b className="font-semibold text-paper">{t.b}</b>
                <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-paper/50">{t.cap}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
