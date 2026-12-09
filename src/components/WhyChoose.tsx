import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import Icon from "./ui/Icon";
import { WHY } from "@/lib/content";

export default function WhyChoose() {
  return (
    <section id="why" className="section bg-paper" aria-labelledby="why-h">
      <Container>
        <SectionHeader
          num="03 — Why Dayton Roof"
          titleId="why-h"
          title="Why homeowners keep calling the same company."
          lead="No gimmicks, no pressure, no out-of-town crews. Just the things that have kept us in business since 1947."
        />
        <Reveal className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.h} className="flex flex-col gap-3.5 bg-paper p-[clamp(26px,3vw,38px)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border-[1.5px] border-line text-brick">
                <Icon name={w.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-f2 font-medium">{w.h}</h3>
              <p className="text-f1 leading-[1.55] text-ink-2">{w.p}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
