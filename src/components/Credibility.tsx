import { ShieldCheck, Sparkles, Shield, Award } from "lucide-react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import { CREDENTIALS } from "@/lib/content";

const ICONS = [ShieldCheck, Sparkles, Shield, Award];

export default function Credibility() {
  return (
    <section className="border-b border-line bg-paper-2" aria-label="Credentials">
      <Container className="grid items-center gap-[30px] py-[clamp(40px,6vw,64px)] md:grid-cols-[.9fr_1.1fr] md:gap-14">
        <Reveal className="max-w-[52ch]">
          <span className="eyebrow">Credentials &amp; Affiliations</span>
          <p className="mt-4 text-f2 leading-[1.4] text-ink">
            The oldest continuously operating roofing company in Dayton — and credentialed to prove it.
          </p>
          <p className="mt-3.5 text-ink-2">
            Every roof we install is handled by trained, manufacturer-certified professionals. Our
            credentials aren&apos;t badges on a page; they&apos;re the reason a 1947 handshake still means
            something in the Miami Valley today.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {CREDENTIALS.map((c, i) => {
            const Ico = ICONS[i];
            return (
              <div key={c.k} className="flex flex-col gap-1.5 bg-paper-2 px-5 py-[22px]">
                <span className="flex items-center gap-[9px] font-display text-[1.02rem] font-semibold">
                  <Ico className="h-[18px] w-[18px] flex-none text-brick" strokeWidth={1.7} />
                  {c.k}
                </span>
                <span className="text-f1 leading-[1.45] text-muted">{c.v}</span>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
