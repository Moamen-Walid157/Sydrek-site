"use client";

import { motion } from "motion/react";
import { Activity, Cloud, CodeXml, ShieldCheck, type LucideIcon } from "lucide-react";
import { stackGroups } from "@/lib/content";
import { ease } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { SpotCard } from "@/components/spot-card";

const icons: Record<string, LucideIcon> = { build: CodeXml, run: Cloud, secure: ShieldCheck, watch: Activity };

export function Stack() {
  return (
    <section id="stack" className="shell py-20 md:py-28">
      <SectionHeading
        index="06 · Stack"
        title="Tools with a job."
        accent="with a job."
        text="Chosen for the product in front of us — a site, a CRM, an LMS, or a mobile app — and for the system that has to stay standing."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {stackGroups.map((group, groupIndex) => {
          const Icon = icons[group.id] ?? CodeXml;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: (groupIndex % 2) * 0.08, ease }}
            >
              <SpotCard className="glass group h-full overflow-hidden rounded-[30px] p-6 md:p-8">
                <div className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_68%)] transition-transform duration-700 group-hover:scale-125" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_14px_34px_-12px_rgba(37,99,255,0.9)] transition-transform duration-500 group-hover:rotate-[-8deg]">
                      <Icon size={24} strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Layer 0{groupIndex + 1}</p>
                      <h3 className="mt-0.5 font-display text-3xl font-bold tracking-[-0.04em]">{group.label}</h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {group.items.length} tools
                  </span>
                </div>
                <p className="relative mt-5 max-w-sm text-sm leading-relaxed text-muted">{group.note}</p>
                <ul className="relative mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {group.items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, ease, delay: 0.2 + itemIndex * 0.05 }}
                      className="flex items-center gap-2 rounded-xl border border-line bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] px-3 py-2.5 text-[13px] font-medium transition-colors hover:border-[#2563ff]/50 hover:text-[#2563ff] dark:hover:border-[#22d3ee]/50 dark:hover:text-[#22d3ee]"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)]" />
                      <span className="truncate">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </SpotCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
