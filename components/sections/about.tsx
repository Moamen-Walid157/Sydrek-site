"use client";

import { useRef } from "react";
import Image from "next/image";
import NumberFlow from "@number-flow/react";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Layers, Radar, Workflow, type LucideIcon } from "lucide-react";
import { ease } from "@/lib/utils";
import { Eyebrow, SectionTitle } from "@/components/section-heading";

const stats = [
  { value: 10, suffix: "", label: "Core services" },
  { value: 50, suffix: "+", label: "Further capabilities" },
  { value: 3, suffix: "", label: "Ways to start" },
];

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Layers, title: "Structure first", text: "Pages, data, and roles drawn before the build." },
  { icon: Workflow, title: "One system", text: "Site, CRM, and app share the same spine." },
  { icon: Radar, title: "Always watched", text: "Every launch ships with the dashboard that guards it." },
];

export function About() {
  const reduce = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const play = useInView(statsRef, { once: true, amount: 0.4 });
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="about" className="shell py-20 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.35),transparent_65%)] blur-2xl" />
          <div className="border-glow relative aspect-square overflow-hidden rounded-[40px] border border-white/10 shadow-[0_40px_100px_-40px_rgba(37,99,255,0.7)]">
            <motion.div className="absolute -inset-[8%]" style={reduce ? undefined : { y: drift }}>
              <Image
                src="/images/mark-full.jpg"
                alt="The Sydrek mark: a silver S between white and blue chevrons on a navy field"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,7,20,0.75),transparent_45%)]" />
            <div className="absolute inset-x-6 bottom-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white uppercase backdrop-blur-md">
                Silver · structure
              </span>
              <span className="rounded-full border border-[#22d3ee]/30 bg-[#2563ff]/30 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white uppercase backdrop-blur-md">
                Blue · direction
              </span>
            </div>
          </div>
        </motion.div>

        <div>
          <Eyebrow>09 · About</Eyebrow>
          <SectionTitle title="A stable lattice. A live signal." accent="A live signal." className="mt-5" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
          >
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              The Sydrek mark is an S held between two chevrons. Silver carries the structure. Blue marks the direction. Two nodes stay in sync — the same standard we hold a website, a CRM, or an app to.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              We build the product people see and the system underneath it: sites, landing pages, CRMs, ERPs, dashboards, learning, content, and mobile.
            </p>
          </motion.div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {principles.map((item, index) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.2 + index * 0.08 }}
                className="glass rounded-2xl p-4"
              >
                <item.icon size={18} className="text-[#2563ff] dark:text-[#22d3ee]" />
                <p className="mt-3 text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
              </motion.li>
            ))}
          </ul>

          <div ref={statsRef} className="mt-8 grid grid-cols-3 divide-x divide-[var(--line)] rounded-2xl border border-line">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-5 md:px-6">
                <span className="mb-3 block h-[3px] w-8 rounded-full bg-[linear-gradient(90deg,#2563ff,#22d3ee)] shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
                <p className="font-display text-4xl font-bold tracking-[-0.05em] tabular-nums md:text-5xl">
                  <NumberFlow value={play ? stat.value : 0} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs leading-snug text-muted md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
