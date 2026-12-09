import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import Icon from "./ui/Icon";
import { PROCESS } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="section bg-paper" aria-labelledby="proc-h">
      <Container>
        <SectionHeader
          num="06 — How It Works"
          titleId="proc-h"
          title="A simple path from first call to final inspection."
          lead="No surprises. You'll know what's happening at every stage of the project."
        />
      </Container>
      <Reveal className="grid grid-cols-1 gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((s) => (
          <div key={s.num} className="group flex flex-col gap-3.5 bg-paper px-[clamp(20px,2.4vw,30px)] py-[30px]">
            <div className="font-display text-f4 font-medium leading-none text-paper-3 transition-colors group-hover:text-brick">
              {s.num}
            </div>
            <Icon name={s.icon} className="h-[34px] w-[34px] text-brick" />
            <h3 className="text-f2 font-medium">{s.h}</h3>
            <p className="text-f1 leading-[1.5] text-ink-2">{s.p}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
