"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { engagements } from "@/lib/content";
import { cn, ease } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { SpotCard } from "@/components/spot-card";

export function Engagement() {
  return (
    <section id="engage" className="shell py-20 md:py-28">
      <SectionHeading
        align="center"
        index="08 · Engagement"
        title="Three ways to start."
        accent="to start."
        text="A landing page, a full system, or a partnership after launch. Sized to the website, CRM, ERP, or app you actually need."
      />
      <div className="grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
        {engagements.map((item, index) => {
          const featured = "featured" in item && item.featured;
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.75, ease, delay: index * 0.1 }}
              className={cn(featured && "border-glow rounded-[32px] lg:-my-5")}
            >
              <SpotCard
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-[32px] p-7 md:p-9",
                  featured
                    ? "bg-[linear-gradient(165deg,#0f1d4a_0%,#0a1230_45%,#070b1a_100%)] text-white shadow-[0_40px_90px_-30px_rgba(37,99,255,0.7)]"
                    : "glass",
                )}
              >
                {featured && (
                  <>
                    <div className="pointer-events-none absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.55),transparent_65%)] blur-xl" />
                    <span className="absolute top-6 right-6 inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)] px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase shadow-[0_8px_24px_-8px_rgba(34,211,238,0.9)]">
                      <Sparkles size={12} />
                      Most chosen
                    </span>
                  </>
                )}
                <p className={cn("relative font-mono text-[11px] tracking-[0.16em] uppercase", featured ? "text-[#7dd3fc]" : "text-[#2563ff] dark:text-[#22d3ee]")}>
                  0{index + 1} · {item.time}
                </p>
                <h3 className="relative mt-4 font-display text-4xl font-bold tracking-[-0.045em]">{item.name}</h3>
                <p className={cn("relative mt-3 text-[15px] leading-relaxed", featured ? "text-[#b7c3e0]" : "text-muted")}>{item.text}</p>
                <div className={cn("relative my-7 h-px", featured ? "bg-white/12" : "bg-[var(--line)]")} />
                <ul className="relative grid flex-1 content-start gap-3 text-sm">
                  {item.items.map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          featured ? "bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white" : "bg-[#2563ff]/12 text-[#2563ff] dark:bg-[#22d3ee]/12 dark:text-[#22d3ee]",
                        )}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    "btn relative mt-9 w-full !py-3.5",
                    featured ? "btn-primary hero-cta" : "btn-ghost",
                  )}
                >
                  Talk through it
                  <ArrowUpRight className="size-4" />
                </Link>
              </SpotCard>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-12 text-center text-sm text-muted">
        Not sure which fits?{" "}
        <Link href="/tools/estimate" className="font-semibold text-[#2563ff] underline-offset-4 hover:underline dark:text-[#22d3ee]">
          Try the free cost estimator
        </Link>
      </p>
    </section>
  );
}
