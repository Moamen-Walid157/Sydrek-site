"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Activity, Database, Globe, Network, Waypoints, type LucideIcon } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { Eyebrow, SectionTitle } from "@/components/section-heading";

const nodes: { id: string; label: string; icon: LucideIcon; detail: string; tech: string }[] = [
  { id: "edge", label: "Edge", icon: Globe, detail: "The website, the landing page, or the first screen of the app.", tech: "Next.js · CDN · React Native" },
  { id: "api", label: "API", icon: Waypoints, detail: "The contract between a CRM, an ERP, a CMS, and the dashboard.", tech: "REST · GraphQL · Webhooks" },
  { id: "domain", label: "Domain", icon: Network, detail: "The rules of the business, kept apart from the interface.", tech: "Node.js · Python · Workers" },
  { id: "data", label: "Data", icon: Database, detail: "Customers, courses, orders, and content with a place to live.", tech: "PostgreSQL · Redis · Storage" },
  { id: "observe", label: "Signals", icon: Activity, detail: "The dashboard that tells you the product is still working.", tech: "OpenTelemetry · Grafana · Alerts" },
];

const GAP = 62;

export function Lattice() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(1);
  const current = nodes[active];

  return (
    <section className="shell py-16 md:py-24">
      <div className="glass relative overflow-hidden rounded-[36px] p-6 md:p-12">
        <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.22),transparent_65%)] blur-2xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <Eyebrow>The lattice</Eyebrow>
            <SectionTitle title="Five layers. One signal path." accent="One signal path." className="mt-5" />
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Every system we ship has the same spine. Select a layer — that is the conversation we start with your team.
            </p>

            <div className="mt-8 grid gap-1.5">
              {nodes.map((node, nodeIndex) => {
                const on = nodeIndex === active;
                const Icon = node.icon;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(nodeIndex)}
                    onFocus={() => setActive(nodeIndex)}
                    onClick={() => setActive(nodeIndex)}
                    className={cn(
                      "relative flex items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-300",
                      on ? "border-[#2563ff]/40 bg-[#2563ff]/[0.07] dark:border-[#22d3ee]/30" : "border-transparent hover:bg-[color-mix(in_srgb,var(--fg)_4%,transparent)]",
                    )}
                  >
                    <span className="font-mono text-[11px] text-muted">0{nodeIndex + 1}</span>
                    <Icon size={16} className={cn("transition-colors", on ? "text-[#2563ff] dark:text-[#22d3ee]" : "text-muted")} />
                    <span className={cn("font-display text-lg font-medium tracking-[-0.02em]", !on && "text-muted")}>{node.label}</span>
                    <span className="ml-auto hidden font-mono text-[10.5px] tracking-[0.06em] text-muted sm:block">{node.tech}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease }}
                className="mt-6 max-w-md text-base leading-relaxed"
              >
                <span className="font-display text-xl font-semibold tracking-[-0.03em]">{current.label}. </span>
                <span className="text-muted">{current.detail}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative mx-auto h-[320px] w-full max-w-[520px] md:h-[480px]" aria-hidden>
            <div className="absolute top-[64%] left-1/2 md:top-[58%] size-[280px] -translate-x-1/2 -translate-y-1/2 scale-[0.78] md:size-[300px] md:scale-100">
              <div className="relative size-full [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-42deg)]">
                {nodes.map((node, nodeIndex) => {
                  const on = nodeIndex === active;
                  const Icon = node.icon;
                  const level = nodes.length - 1 - nodeIndex;
                  return (
                    <motion.div
                      key={node.id}
                      className={cn(
                        "absolute inset-0 cursor-pointer rounded-[28px] border transition-[background-color,border-color,box-shadow] duration-500",
                        on
                          ? "border-[#22d3ee] bg-[rgba(37,99,255,0.18)] shadow-[0_0_60px_-6px_rgba(34,211,238,0.6),inset_0_0_40px_rgba(34,211,238,0.18)]"
                          : "border-[#2563ff]/30 bg-white/45 dark:border-[#7dd3fc]/20 dark:bg-[rgba(12,20,48,0.55)]",
                      )}
                      animate={{ z: level * GAP + (on ? 12 : 0), x: on ? -70 : 0, y: on ? 30 : 0 }}
                      transition={{ duration: 0.6, ease }}
                      onMouseEnter={() => setActive(nodeIndex)}
                    >
                      <div className="grid-lines absolute inset-3 rounded-[20px] opacity-60" />
                      <span
                        className={cn(
                          "absolute top-5 left-5 flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.14em] uppercase",
                          on ? "text-[#22d3ee]" : "text-muted",
                        )}
                      >
                        <Icon size={14} />
                        {node.label}
                      </span>
                      <span className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22d3ee] shadow-[0_0_14px_#22d3ee]">
                        {!reduce && <span className="lattice-pulse" style={{ animationDelay: `${level * 0.35}s` }} />}
                      </span>
                      {[25, 75].map((spot) => (
                        <span
                          key={spot}
                          className="absolute size-1.5 rounded-full bg-[#2563ff]/60"
                          style={{ left: `${spot}%`, top: `${100 - spot}%` }}
                        />
                      ))}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
