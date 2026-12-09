"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { faqs, socials } from "@/lib/content";
import { cn, ease } from "@/lib/utils";
import { Eyebrow, SectionTitle } from "@/components/section-heading";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="shell py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>10 · Questions</Eyebrow>
          <SectionTitle title="Before the first call." accent="first call." className="mt-5" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
            The practical questions people ask before they brief a website, a CRM, an ERP, or an app.
          </p>

          <div className="glass relative mt-8 overflow-hidden rounded-[26px] p-6">
            <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.3),transparent_65%)]" />
            <p className="relative font-display text-xl font-bold tracking-[-0.03em]">Still have a question?</p>
            <p className="relative mt-2 text-sm leading-relaxed text-muted">Ask it directly on WhatsApp, or send a brief and we&apos;ll answer with a first slice.</p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              <a href={socials.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary">
                <MessageCircle className="size-4" />
                WhatsApp us
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid content-start gap-3">
          {faqs.map((item, index) => {
            const on = open === index;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{ duration: 0.6, ease, delay: index * 0.05 }}
                className={cn(
                  "overflow-hidden rounded-[22px] border transition-all duration-500",
                  on
                    ? "border-[#2563ff]/40 bg-[linear-gradient(160deg,rgba(37,99,255,0.1),rgba(34,211,238,0.04))] shadow-[0_24px_60px_-30px_rgba(37,99,255,0.6)] dark:border-[#22d3ee]/30"
                    : "glass",
                )}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? -1 : index)}
                  className="flex w-full items-center gap-5 px-5 py-5 text-left md:px-7 md:py-6"
                >
                  <span className={cn("font-mono text-[12px] transition-colors", on ? "text-[#2563ff] dark:text-[#22d3ee]" : "text-muted")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-lg font-semibold tracking-[-0.025em] md:text-xl">{item.q}</span>
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                      on ? "rotate-45 border-transparent bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white" : "border-line text-muted",
                    )}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-5 pb-6 pl-[3.6rem] text-[15px] leading-relaxed text-muted md:px-7 md:pb-7 md:pl-[4.6rem]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
