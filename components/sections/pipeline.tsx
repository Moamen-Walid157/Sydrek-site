"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Terminal } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";

const stages = [
  { id: "commit", label: "Commit", line: "rev    a4c91e2  ·  main", note: "Every change starts as a small, reviewable slice." },
  { id: "review", label: "Review", line: "checks 14 passed · 0 failed", note: "Types, tests, and the contract of the API before anything merges." },
  { id: "build", label: "Build", line: "image  api@2.14.0  ·  signed", note: "A reproducible artifact, not a laptop that happened to work." },
  { id: "preview", label: "Preview", line: "slice  214  ·  ready", note: "A real environment for the change, before it touches production." },
  { id: "canary", label: "Canary", line: "traffic  5%  ·  eu-west-1", note: "A thin slice of live traffic, watched before the rest follows." },
  { id: "release", label: "Release", line: "rollout  100%  ·  rollback armed", note: "The full release, with the previous version one step away." },
] as const;

const metrics = [
  ["p95", "64ms"],
  ["errors", "0.02%"],
  ["regions", "3"],
  ["rollback", "< 30s"],
] as const;

export function Pipeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = stages[index];
  const running = inView && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % stages.length), index === stages.length - 1 ? 3600 : 2200);
    return () => window.clearTimeout(timer);
  }, [index, running]);

  const fill = (index / (stages.length - 1)) * 100;

  return (
    <section id="pipeline" className="shell py-20 md:py-28">
      <SectionHeading
        index="05 · Release"
        title="From commit to live."
        accent="to live."
        text="A site, a CRM, or an app is finished when it is running, watched, and reversible. This is the path every serious change takes."
      />

      <div
        ref={ref}
        className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#050916] p-5 text-[#dbe6ff] shadow-[0_40px_100px_-40px_rgba(37,99,255,0.55)] md:p-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,255,0.25),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(125,170,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(125,170,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />

        <div className="relative">
          <div className="relative mx-1 sm:mx-6">
            <div className="absolute top-6 right-[calc(8.33%+0.25rem)] left-[calc(8.33%+0.25rem)] hidden h-[2px] rounded-full bg-white/10 sm:block">
              <motion.div
                className="relative h-full rounded-full bg-[linear-gradient(90deg,#2563ff,#22d3ee)] shadow-[0_0_14px_#22d3ee]"
                animate={{ width: `${fill}%` }}
                transition={{ duration: 0.7, ease }}
              >
                {!reduce && index > 0 && <span className="pipeline-pulse" />}
              </motion.div>
            </div>
            <ol className="relative grid grid-cols-3 gap-y-6 sm:grid-cols-6">
              {stages.map((stage, stageIndex) => {
                const on = stageIndex === index;
                const done = stageIndex < index;
                return (
                  <li key={stage.id} className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setIndex(stageIndex);
                        setPaused(true);
                      }}
                      className="flex flex-col items-center gap-3"
                      aria-current={on ? "step" : undefined}
                    >
                      <span
                        className={cn(
                          "relative grid size-12 place-items-center rounded-2xl border font-mono text-[12px] transition-all duration-500",
                          on && "border-transparent bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_0_36px_rgba(34,211,238,0.6)]",
                          done && "border-[#22d3ee]/40 bg-[#22d3ee]/10 text-[#22d3ee]",
                          !on && !done && "border-white/12 bg-[#0a1024] text-white/40",
                        )}
                      >
                        {on && !reduce && <span className="ping-ring rounded-2xl" />}
                        {done ? <Check size={16} strokeWidth={2.5} /> : `0${stageIndex + 1}`}
                      </span>
                      <span className={cn("text-[13px] font-medium transition-colors", on ? "text-white" : done ? "text-[#9fdcf0]" : "text-white/45")}>
                        {stage.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease }}
                >
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#22d3ee] uppercase">
                    Stage 0{index + 1} / 0{stages.length}
                  </p>
                  <h3 className="mt-3 font-display text-5xl font-bold tracking-[-0.05em] text-white">{current.label}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-[#a9b8da]">{current.note}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mt-auto lg:grid-cols-2 xl:grid-cols-4">
                {metrics.map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">{label}</p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#03060f]">
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#fb7185]/70" />
                <span className="size-2.5 rounded-full bg-[#fbbf24]/70" />
                <span className="size-2.5 rounded-full bg-[#34d399]/70" />
                <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-white/50">
                  <Terminal size={12} />
                  release.log
                </span>
                <span className="ml-auto flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                  <span className={cn("size-1.5 rounded-full", paused ? "bg-amber-300" : "bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]")} />
                  {paused ? "held" : "live"}
                </span>
              </div>
              <div className="min-h-[300px] p-5 font-mono text-[12.5px] leading-7">
                {stages.slice(0, index + 1).map((stage, stageIndex) => {
                  const last = stageIndex === index;
                  return (
                    <motion.div
                      key={stage.id}
                      initial={reduce || !last ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="flex flex-wrap gap-x-3"
                    >
                      <span className="text-white/30">12:04:{String(10 + stageIndex * 3).padStart(2, "0")}</span>
                      <span className={last ? "text-[#22d3ee]" : "text-[#34d399]"}>{last ? "›" : "✓"}</span>
                      <span className="w-16 text-white">{stage.id}</span>
                      <span className="text-white/60">{stage.line}</span>
                    </motion.div>
                  );
                })}
                <div className="mt-1 flex gap-3">
                  <span className="text-[#22d3ee]">sydrek</span>
                  <span className="text-white/40">›</span>
                  <span className="text-white/80">
                    {index === stages.length - 1 ? "status healthy · all regions" : "watching…"} <span className="caret" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
