"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { serviceIcons } from "@/lib/icons";
import { cn, ease } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { SpotCard } from "@/components/spot-card";

const wide = new Set([0, 5, 7, 9, 10]);

export function Services() {
  return (
    <section id="services" className="shell py-20 md:py-28">
      <SectionHeading
        index="03 · Services"
        title="Eleven systems. One studio."
        accent="One studio."
        text="Websites, systems, search, learning, and mobile — designed and built by the same team. Fifty more sit behind the last card."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon];
          const big = wide.has(index);
          const last = index === services.length - 1;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, ease, delay: (index % 4) * 0.07 }}
              className={cn(big && "lg:col-span-2", last && "sm:col-span-2")}
            >
              <SpotCard
                className={cn(
                  "group flex h-full min-h-[250px] flex-col overflow-hidden rounded-[26px] p-6 md:p-7",
                  last
                    ? "border border-transparent bg-[linear-gradient(135deg,#2563ff,#1d4ed8_40%,#0891b2)] text-white shadow-[0_30px_60px_-30px_rgba(37,99,255,0.9)]"
                    : "glass",
                )}
              >
                {big && (
                  <Icon
                    aria-hidden
                    strokeWidth={0.6}
                    className={cn(
                      "pointer-events-none absolute -right-6 -bottom-8 size-52 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6",
                      last ? "text-white/20" : "text-[#2563ff]/12 dark:text-[#22d3ee]/10",
                    )}
                  />
                )}
                <div className="relative flex items-center justify-between">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]",
                      last
                        ? "bg-white/15 text-white"
                        : "bg-[linear-gradient(135deg,rgba(37,99,255,0.16),rgba(34,211,238,0.16))] text-[#2563ff] ring-1 ring-[#2563ff]/20 dark:text-[#22d3ee] dark:ring-[#22d3ee]/20",
                    )}
                  >
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className={cn("font-mono text-[11px] tracking-[0.16em]", last ? "text-white/70" : "text-muted")}>{service.index}</span>
                </div>
                <div className={cn("relative mt-auto pt-10", big && "max-w-sm")}>
                  <h3 className="font-display text-[26px] font-bold tracking-[-0.035em] md:text-[28px]">{service.title}</h3>
                  <p className={cn("mt-2.5 text-sm leading-relaxed", last ? "text-white/80" : "text-muted")}>{service.text}</p>
                  {last ? (
                    <Link href="/contact" className="btn mt-6 bg-white !text-[#0b1a4a] hover:bg-white/90">
                      Ask about yours
                      <ArrowUpRight className="size-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2563ff] transition-all duration-300 group-hover:translate-x-1 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 dark:text-[#22d3ee]"
                    >
                      Start a brief
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              </SpotCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
