"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import Container from "./ui/Container";
import { COMPANY } from "@/lib/content";

const SERVICES = [
  "Roofing — repair or replacement",
  "Siding",
  "Gutters & gutter protection",
  "Windows & doors",
  "Commercial / property management",
  "Not sure — need an assessment",
];

export default function FinalCta() {
  const [sent, setSent] = useState(false);

  return (
    <section id="estimate" className="relative overflow-hidden bg-brick text-brick-ink" aria-labelledby="final-h">
      <div
        className="absolute inset-0 opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg,rgba(0,0,0,.05) 0 2px,transparent 2px 10px)",
        }}
      />
      <Container className="relative z-[2] grid items-center gap-11 py-[clamp(60px,8vw,104px)] md:grid-cols-2 md:gap-16">
        <div>
          <span className="eyebrow eyebrow-light">Request a Free Estimate</span>
          <h2 id="final-h" className="mt-4 max-w-[16ch] text-f5 text-brick-ink">
            Let&apos;s protect what&apos;s under your roof.
          </h2>
          <p className="mt-5 max-w-[46ch] text-f2 text-brick-ink/85">
            Tell us what you need and we&apos;ll follow up to schedule your free, no-obligation on-site
            estimate.
          </p>
          <a href={COMPANY.phoneHref} className="mt-7 inline-flex items-center gap-3 font-display text-f3 font-medium">
            <Phone className="h-[26px] w-[26px]" strokeWidth={1.8} />
            <span>
              <small className="block font-body text-f1 font-semibold uppercase tracking-[0.14em] opacity-75">
                Call for a free estimate
              </small>
              {COMPANY.phone}
            </span>
          </a>
        </div>

        <div className="rounded-[3px] bg-paper p-[clamp(26px,3vw,38px)] text-ink">
          <h3 className="text-f2 font-medium">Start your estimate</h3>
          <p className="mt-1 text-f1 text-muted">It takes about a minute. We&apos;ll reach out to confirm a time.</p>

          <form
            className="mt-[22px] grid gap-3.5"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid grid-cols-2 gap-3.5">
              <Field id="fn" label="First name" autoComplete="given-name" />
              <Field id="ln" label="Last name" autoComplete="family-name" />
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <Field id="ph" label="Phone" type="tel" autoComplete="tel" />
              <Field id="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" />
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ink-2">
                What do you need?
              </span>
              <select
                className="w-full rounded-[3px] border border-line bg-paper px-3.5 py-3 text-f1 focus:border-brick focus:outline focus:outline-2 focus:outline-brick"
                defaultValue={SERVICES[0]}
              >
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ink-2">
                Anything else? (optional)
              </span>
              <textarea
                rows={3}
                className="w-full rounded-[3px] border border-line bg-paper px-3.5 py-3 text-f1 focus:border-brick focus:outline focus:outline-2 focus:outline-brick"
              />
            </label>

            <button
              type="submit"
              className="mt-1 w-full justify-center rounded-[3px] border-[1.5px] border-brick bg-brick px-[1.5em] py-[0.95em] text-f1 font-semibold text-brick-ink transition-colors hover:bg-brick-deep"
            >
              {sent ? "Request received (demo)" : "Request My Free Estimate"}
            </button>

            <p className="text-center text-[0.72rem] text-muted">
              Demonstration form — submitting does not send or store any information.
            </p>

            {sent && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[3px] border border-brick bg-[#f7ece9] p-[18px] text-f1 leading-[1.5] text-brick-deep"
              >
                <b>Thanks — this is a demo.</b> In the live website, your request would reach Dayton Roof &amp;
                Remodeling and you&apos;d get a call back to schedule. No information was collected or
                transmitted.
              </div>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "tel";
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ink-2">{label}</span>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="w-full rounded-[3px] border border-line bg-paper px-3.5 py-3 text-f1 focus:border-brick focus:outline focus:outline-2 focus:outline-brick"
      />
    </label>
  );
}
