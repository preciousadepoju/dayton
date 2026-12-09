import Reveal from "./Reveal";

export default function SectionHeader({
  num,
  title,
  lead,
  titleId,
}: {
  num: string;
  title: string;
  lead: string;
  titleId?: string;
}) {
  return (
    <Reveal className="mb-[clamp(36px,5vw,64px)] grid items-end gap-5 md:grid-cols-[1.1fr_.9fr] md:gap-10">
      <div>
        <span className="font-display text-f1 tracking-[0.2em] text-muted">{num}</span>
        <h2 id={titleId} className="mt-3.5 max-w-[20ch] text-f4">
          {title}
        </h2>
      </div>
      <p className="max-w-[60ch] text-f2 leading-[1.5] text-ink-2 md:justify-self-end">
        {lead}
      </p>
    </Reveal>
  );
}
