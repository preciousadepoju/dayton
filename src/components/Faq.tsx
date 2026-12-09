"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { FAQ } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="section bg-paper" aria-labelledby="faq-h">
      <Container className="grid items-start gap-11 md:grid-cols-[.75fr_1.25fr] md:gap-16">
        <Reveal>
          <span className="font-display text-f1 tracking-[0.2em] text-muted">08 — Questions</span>
          <h2 id="faq-h" className="mt-3.5 text-f4">
            Good to know before you call.
          </h2>
          <p className="mt-[18px] max-w-[46ch] text-f2 leading-[1.5] text-ink-2">
            Still have a question? We&apos;re happy to answer it during your free estimate.
          </p>
          <Button href="#estimate" variant="dark" className="mt-6">
            Request a Free Estimate
          </Button>
        </Reveal>

        <Reveal as="div" className="border-t border-line">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-f2 font-medium text-ink"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <Plus
                      className={`h-[22px] w-[22px] flex-none text-brick transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[70ch] pb-[26px] leading-[1.6] text-ink-2">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
