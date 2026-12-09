import { Phone, Mail, MapPin } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { LogoMark } from "./ui/Brand";
import { COMPANY } from "@/lib/content";

const SERVICES = [
  "Residential Roofing",
  "Commercial Roofing",
  "Siding",
  "Gutters & Protection",
  "Windows & Doors",
];

const COMPANY_LINKS = [
  { label: "About Us", href: "#history" },
  { label: "Our Work", href: "#work" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Our Process", href: "#process" },
  { label: "Service Areas", href: "#areas" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container>
        <div className="grid gap-10 py-[clamp(50px,6vw,78px)] md:grid-cols-[1.4fr_1fr_1fr] lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-12">
          <div>
            <span className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" onDark />
              <span className="flex flex-col leading-none">
                <b className="font-display text-[1.04rem] font-semibold text-paper">{COMPANY.shortName}</b>
                <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-paper/50">
                  &amp; Remodeling · Est. 1947
                </span>
              </span>
            </span>
            <p className="mt-5 max-w-[34ch] text-f1 leading-[1.6] text-paper/60">
              Dayton&apos;s oldest and most reliable roofing company — serving homeowners and businesses
              throughout the Miami Valley with roofing, siding, gutters, windows and doors since 1947.
            </p>
          </div>

          <FooterCol title="Services">
            {SERVICES.map((s) => (
              <li key={s}>
                <a href="#services" className="text-paper/80 transition-colors hover:text-paper">
                  {s}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Company">
            {COMPANY_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-paper/80 transition-colors hover:text-paper">
                  {l.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <div>
            <h4 className="mb-[18px] text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-paper/50">
              Get in touch
            </h4>
            <ul className="grid gap-[11px] text-f1">
              <li className="flex items-start gap-2.5 text-paper/80">
                <Phone className="mt-[3px] h-4 w-4 flex-none text-brick-soft" strokeWidth={1.8} />
                <a href={COMPANY.phoneHref} className="hover:text-paper">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-paper/80">
                <Mail className="mt-[3px] h-4 w-4 flex-none text-brick-soft" strokeWidth={1.8} />
                <a href={COMPANY.emailHref} className="hover:text-paper">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-paper/80">
                <MapPin className="mt-[3px] h-4 w-4 flex-none text-brick-soft" strokeWidth={1.8} />
                <span>Dayton, Ohio &amp; the Miami Valley</span>
              </li>
            </ul>
            <Button href="#estimate" className="mt-5">
              Request a Free Estimate
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line-dark py-6 text-f1 text-paper/55">
          <span>
            © {new Date().getFullYear()} Dayton Roof &amp; Remodeling. Redesign concept — not an official
            website.
          </span>
          <div className="flex flex-wrap gap-5">
            <a href="#top" className="hover:text-paper">
              Back to top
            </a>
            <a href="#faq" className="hover:text-paper">
              FAQ
            </a>
            <a href="#estimate" className="hover:text-paper">
              Free Estimate
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-[18px] text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-paper/50">
        {title}
      </h4>
      <ul className="grid gap-[11px] text-f1">{children}</ul>
    </div>
  );
}
