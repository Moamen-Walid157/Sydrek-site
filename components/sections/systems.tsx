"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { systems } from "@/lib/content";
import { systemIcons } from "@/lib/icons";
import { cn, ease } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";

const DWELL = 5200;

export function Systems() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);
  const current = systems[index];
  const Icon = systemIcons[current.id];
  const playing = inView && !pinned && !reduce;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % systems.length), DWELL);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  const others = systems.filter((item) => item.id !== current.id);
  const inner = others.slice(0, 4);
  const outer = others.slice(4);

  return (
    <section id="systems" ref={ref} className="shell py-20 md:py-28">
      <SectionHeading
        index="02 · Systems"
        title="Software, named precisely."
        accent="named precisely."
        text="Websites, CRMs, ERPs, dashboards, search, AI, learning, content, and mobile. Open one — the panel is the work."
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
        <div role="tablist" aria-label="Software systems" className="grid content-start gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {systems.map((item, itemIndex) => {
            const selected = itemIndex === index;
            const ItemIcon = systemIcons[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setIndex(itemIndex);
                  setPinned(true);
                }}
                className={cn(
                  "group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-3 text-left transition-colors",
                  selected ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="systems-active"
                    transition={{ duration: 0.5, ease }}
                    className="glass absolute inset-0 rounded-2xl"
                  />
                )}
                <span
                  className={cn(
                    "relative grid size-9 shrink-0 place-items-center rounded-xl border transition-all duration-300",
                    selected
                      ? "border-transparent bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_8px_24px_-8px_rgba(37,99,255,0.9)]"
                      : "border-line group-hover:border-[#2563ff]/40",
                  )}
                >
                  <ItemIcon size={16} strokeWidth={1.8} />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block font-mono text-[10px] tracking-[0.16em] uppercase opacity-60">{item.index}</span>
                  <span className="block truncate font-display text-[17px] font-medium tracking-[-0.02em]">{item.title}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className={cn("relative shrink-0 transition-all duration-300", selected ? "text-[#22d3ee] opacity-100" : "opacity-0 group-hover:opacity-60")}
                />
                {selected && playing && (
                  <motion.span
                    key={`bar-${index}`}
                    className="absolute bottom-0 left-4 h-[2px] origin-left rounded-full bg-[linear-gradient(90deg,#2563ff,#22d3ee)]"
                    style={{ width: "calc(100% - 2rem)" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DWELL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="glass relative overflow-hidden rounded-[32px] lg:sticky lg:top-28 lg:self-start">
          <div className="relative h-[260px] overflow-hidden border-b border-line md:h-[300px]">
            <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
            <div className="absolute top-1/2 left-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.35),transparent_65%)] blur-2xl" />

            <div className="orbit-ring size-[190px]">
              {inner.map((item, itemIndex) => {
                const NodeIcon = systemIcons[item.id];
                const angle = (itemIndex / inner.length) * Math.PI * 2;
                return (
                  <span
                    key={item.id}
                    className="orbit-node grid size-9 place-items-center rounded-xl border border-line bg-[var(--bg)] text-muted shadow-[var(--shadow)]"
                    style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                  >
                    <NodeIcon size={15} strokeWidth={1.7} />
                  </span>
                );
              })}
            </div>
            <div className="orbit-ring is-reverse size-[330px] md:size-[400px]">
              {outer.map((item, itemIndex) => {
                const NodeIcon = systemIcons[item.id];
                const angle = (itemIndex / outer.length) * Math.PI * 2 + 0.4;
                return (
                  <span
                    key={item.id}
                    className="orbit-node grid size-8 place-items-center rounded-lg border border-line bg-[var(--bg)] text-muted/80"
                    style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                  >
                    <NodeIcon size={13} strokeWidth={1.7} />
                  </span>
                );
              })}
            </div>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.6, rotate: 20 }}
                transition={{ duration: 0.5, ease }}
                className="absolute top-1/2 left-1/2 -mt-11 -ml-11 grid size-22 place-items-center rounded-[26px] bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_0_0_8px_rgba(37,99,255,0.12),0_20px_60px_-10px_rgba(37,99,255,0.9)]"
              >
                <Icon size={34} strokeWidth={1.6} />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={current.index}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease }}
                className="numeral-outline absolute right-6 bottom-2 font-display text-[88px] leading-none font-bold tracking-[-0.06em] md:text-[110px]"
                aria-hidden
              >
                {current.index}
              </motion.span>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              role="tabpanel"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease }}
              className="p-6 md:p-9"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#2563ff] uppercase dark:text-[#22d3ee]">{current.signal}</p>
              <h3 className="mt-3 font-display text-4xl font-bold tracking-[-0.045em] md:text-5xl">{current.title}</h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">{current.lead}</p>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {current.points.map((point, pointIndex) => (
                  <motion.li
                    key={point}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease, delay: 0.15 + pointIndex * 0.07 }}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] px-4 py-3 text-sm"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {point}
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-primary mt-8">
                Start with {current.id === "more" ? "something else" : current.title}
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
