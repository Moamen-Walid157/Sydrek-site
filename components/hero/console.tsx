"use client";

import { useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  Bot,
  Boxes,
  ChartColumn,
  Command,
  Globe,
  Search,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn, ease } from "@/lib/utils";

type Kpi = { label: string; value: number; prefix?: string; suffix?: string; digits?: number; delta: string; good?: boolean };
type Row = { name: string; tag: string; value: string; state: "live" | "warm" | "idle" };
type View = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  crumb: string;
  kpis: Kpi[];
  series: number[];
  feed: { time: string; text: string }[];
  rows: Row[];
};

const views: View[] = [
  {
    id: "crm",
    label: "CRM",
    icon: Users,
    title: "Pipeline",
    crumb: "Sales · Q4 pipeline",
    kpis: [
      { label: "Open deals", value: 248, delta: "+12.4%", good: true },
      { label: "Pipeline value", value: 1.84, prefix: "$", suffix: "M", digits: 2, delta: "+18.1%", good: true },
      { label: "Win rate", value: 34.6, suffix: "%", digits: 1, delta: "+4.2%", good: true },
    ],
    series: [22, 28, 26, 34, 31, 40, 38, 47, 44, 55, 61, 68],
    feed: [
      { time: "12:04", text: "Lead from /launch landed in CRM" },
      { time: "12:05", text: "Deal moved to Proposal · $84k" },
      { time: "12:06", text: "Agent drafted the follow-up" },
    ],
    rows: [
      { name: "Nile Logistics", tag: "Proposal", value: "$84,000", state: "live" },
      { name: "Makan Holdings", tag: "Negotiation", value: "$212,500", state: "live" },
      { name: "Four Weeks Travel", tag: "Discovery", value: "$36,900", state: "warm" },
      { name: "Delta Clinics", tag: "Qualified", value: "$58,200", state: "idle" },
    ],
  },
  {
    id: "erp",
    label: "ERP",
    icon: Boxes,
    title: "Operations",
    crumb: "Finance · Inventory · Orders",
    kpis: [
      { label: "Orders today", value: 1284, delta: "+9.3%", good: true },
      { label: "Inventory value", value: 3.2, prefix: "$", suffix: "M", digits: 1, delta: "−1.1%", good: false },
      { label: "On-time delivery", value: 98.6, suffix: "%", digits: 1, delta: "+0.8%", good: true },
    ],
    series: [40, 44, 39, 47, 52, 49, 56, 54, 60, 58, 64, 66],
    feed: [
      { time: "09:12", text: "PO-4471 approved by finance" },
      { time: "09:14", text: "Stock rebalanced across 3 hubs" },
      { time: "09:15", text: "Invoices reconciled · 0 errors" },
    ],
    rows: [
      { name: "SKU-2201 · Cartons", tag: "Restock", value: "4,120 u", state: "warm" },
      { name: "Cairo hub", tag: "Dispatching", value: "312 orders", state: "live" },
      { name: "Alexandria hub", tag: "Dispatching", value: "188 orders", state: "live" },
      { name: "Payroll · Nov", tag: "Scheduled", value: "$146,300", state: "idle" },
    ],
  },
  {
    id: "dashboards",
    label: "Analytics",
    icon: ChartColumn,
    title: "Control room",
    crumb: "Live · All regions",
    kpis: [
      { label: "Revenue", value: 128.4, prefix: "$", suffix: "k", digits: 1, delta: "+18.2%", good: true },
      { label: "Active users", value: 9402, delta: "+4.1%", good: true },
      { label: "p95 latency", value: 82, suffix: "ms", delta: "−12ms", good: true },
    ],
    series: [30, 36, 33, 45, 42, 51, 48, 46, 58, 63, 59, 72],
    feed: [
      { time: "14:30", text: "Threshold hit on /checkout · auto-scaled" },
      { time: "14:31", text: "Workers 8 → 12 · cpu 71%" },
      { time: "14:31", text: "Alert resolved in 48s" },
    ],
    rows: [
      { name: "eu-west-1", tag: "Healthy", value: "99.99%", state: "live" },
      { name: "me-central-1", tag: "Healthy", value: "99.97%", state: "live" },
      { name: "us-east-1", tag: "Scaling", value: "99.92%", state: "warm" },
      { name: "Edge cache", tag: "Warm", value: "4,412 keys", state: "idle" },
    ],
  },
  {
    id: "seo",
    label: "SEO / GEO",
    icon: Search,
    title: "Search & AI visibility",
    crumb: "Organic · AI answers",
    kpis: [
      { label: "Organic sessions", value: 48.2, suffix: "k", digits: 1, delta: "+31.7%", good: true },
      { label: "AI citations", value: 312, delta: "+64", good: true },
      { label: "Avg. position", value: 3.4, digits: 1, delta: "↑ 2.1", good: true },
    ],
    series: [12, 15, 19, 18, 24, 29, 33, 31, 40, 46, 52, 61],
    feed: [
      { time: "08:02", text: "Cited in an AI answer · “crm egypt”" },
      { time: "08:10", text: "Schema validated on 140 pages" },
      { time: "08:11", text: "Core Web Vitals · all green" },
    ],
    rows: [
      { name: "/services/crm", tag: "Top 3", value: "12.4k", state: "live" },
      { name: "/work/its-system", tag: "Rising", value: "8.1k", state: "live" },
      { name: "/tools/roi", tag: "AI cited", value: "5.6k", state: "warm" },
      { name: "/blog/erp-guide", tag: "Indexed", value: "3.2k", state: "idle" },
    ],
  },
  {
    id: "ai",
    label: "AI / Automation",
    icon: Sparkles,
    title: "Automations",
    crumb: "Agents · Workflows",
    kpis: [
      { label: "Tasks automated", value: 12480, delta: "+22.5%", good: true },
      { label: "Hours saved", value: 1936, suffix: "h", delta: "+340h", good: true },
      { label: "Accuracy", value: 99.2, suffix: "%", digits: 1, delta: "+0.6%", good: true },
    ],
    series: [8, 14, 20, 26, 31, 38, 42, 49, 55, 60, 67, 74],
    feed: [
      { time: "11:20", text: "Invoice parsed · pushed to ERP" },
      { time: "11:21", text: "Support ticket triaged · priority high" },
      { time: "11:21", text: "Human approved the refund step" },
    ],
    rows: [
      { name: "Lead enrichment", tag: "Running", value: "1,204 / day", state: "live" },
      { name: "Invoice reader", tag: "Running", value: "860 / day", state: "live" },
      { name: "Ticket triage", tag: "Review", value: "412 / day", state: "warm" },
      { name: "Weekly digest", tag: "Scheduled", value: "Mon 08:00", state: "idle" },
    ],
  },
];

const extras: { label: string; icon: LucideIcon }[] = [
  { label: "Websites", icon: Globe },
  { label: "Mobile apps", icon: Smartphone },
];

const CYCLE_MS = 4600;

function curve(points: number[], width: number, height: number) {
  const max = Math.max(...points) * 1.15;
  const step = width / (points.length - 1);
  const xy = points.map((value, index) => [index * step, height - (value / max) * height] as const);
  let line = `M ${xy[0][0]} ${xy[0][1]}`;
  for (let index = 0; index < xy.length - 1; index++) {
    const [x0, y0] = xy[Math.max(0, index - 1)];
    const [x1, y1] = xy[index];
    const [x2, y2] = xy[index + 1];
    const [x3, y3] = xy[Math.min(xy.length - 1, index + 2)];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    line += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
  }
  return { line, area: `${line} L ${width} ${height} L 0 ${height} Z`, end: xy[xy.length - 1] };
}

export function HeroConsole({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const view = views[index];
  const running = active && !reduce && !pinned && !hover;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % views.length), CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [index, running]);

  const chart = curve(view.series, 600, 170);

  return (
    <div
      className="relative overflow-hidden rounded-[22px] border border-white/12 bg-[linear-gradient(180deg,#0d1430_0%,#080d1f_55%,#070b1a_100%)] text-left text-[#dbe6ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_-20px_80px_-30px_rgba(37,99,255,0.55),0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(125,211,252,0.9),transparent)]" />

      <div className="flex h-12 items-center gap-3 border-b border-white/8 px-4">
        <div className="flex items-center gap-2">
          <img src="/icon-512.png" alt="" width={22} height={22} className="size-[22px] rounded-md" />
          <span className="font-display text-[13px] font-bold tracking-[-0.02em]">sydrek</span>
          <span className="text-white/25">/</span>
          <span className="text-[12px] text-[#8ea0c4]">Nile Group</span>
        </div>
        <div className="mx-auto hidden w-full max-w-[320px] items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[12px] text-[#6e7f9e] md:flex">
          <Search className="size-3.5" />
          Search or run a command…
          <span className="ml-auto rounded border border-white/10 px-1.5 font-mono text-[10px]">⌘K</span>
        </div>
        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-emerald-300 uppercase">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Live
          </span>
          <Bell className="hidden size-4 text-[#8ea0c4] sm:block" />
          <span className="grid size-7 place-items-center rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-[10px] font-bold text-white">NA</span>
        </div>
      </div>

      <div className="grid md:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden border-r border-white/8 p-3 md:block">
          <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#9aabc9]">
            <Command className="size-3.5" />
            Quick actions
          </div>
          <p className="mt-4 mb-2 px-2.5 font-mono text-[9.5px] tracking-[0.18em] text-[#5f6f92] uppercase">Systems</p>
          <div role="tablist" aria-label="Console views" className="grid gap-0.5">
            {views.map((item, itemIndex) => {
              const selected = itemIndex === index;
              const Icon = item.icon;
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
                    "relative flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] transition-colors",
                    selected ? "text-white" : "text-[#9aabc9] hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="console-active"
                      transition={{ duration: 0.45, ease }}
                      className="absolute inset-0 rounded-lg border border-white/10 bg-[linear-gradient(90deg,rgba(37,99,255,0.28),rgba(34,211,238,0.08))]"
                    />
                  )}
                  <Icon className={cn("relative size-3.5", selected && "text-[#7dd3fc]")} />
                  <span className="relative text-[12.5px]">{item.label}</span>
                  {selected && running && (
                    <motion.span
                      key={`progress-${index}`}
                      className="absolute bottom-0 left-2.5 h-px origin-left bg-[#22d3ee]"
                      style={{ width: "calc(100% - 1.25rem)" }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
            {extras.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.label} className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#5f6f92]">
                  <Icon className="size-3.5" />
                  {item.label}
                </span>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-white/8 bg-[radial-gradient(120%_90%_at_0%_0%,rgba(37,99,255,0.25),transparent_70%)] p-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-white">
              <Bot className="size-3.5 text-[#7dd3fc]" />
              Agent online
            </div>
            <p className="mt-1 text-[11px] leading-snug text-[#8ea0c4]">Watching 5 systems. A human signs off the steps that matter.</p>
          </div>
        </aside>

        <div className="min-w-0 p-4 md:p-5">
          <div className="flex items-center justify-between gap-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view.id}
                initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease }}
              >
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#5f6f92] uppercase">{view.crumb}</p>
                <p className="mt-0.5 font-display text-[19px] font-bold tracking-[-0.03em] text-white">{view.title}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center gap-2">
              <div className="hidden rounded-lg border border-white/8 bg-white/[0.03] p-0.5 font-mono text-[10.5px] sm:flex">
                {["7D", "30D", "90D"].map((range) => (
                  <span key={range} className={cn("rounded-md px-2 py-1", range === "30D" ? "bg-white/10 text-white" : "text-[#6e7f9e]")}>
                    {range}
                  </span>
                ))}
              </div>
              <span className="rounded-lg bg-[linear-gradient(135deg,#2563ff,#22d3ee)] px-2.5 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(37,99,255,0.9)]">
                + New
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {view.kpis.map((kpi, kpiIndex) => (
              <div key={kpiIndex} className="relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.025] p-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={`${view.id}-${kpi.label}`}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="truncate text-[11px] text-[#8ea0c4]"
                  >
                    {kpi.label}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-1 font-display text-[clamp(16px,2.2vw,24px)] font-bold tracking-[-0.04em] text-white tabular-nums">
                  <NumberFlow
                    value={kpi.value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    format={{ minimumFractionDigits: kpi.digits ?? 0, maximumFractionDigits: kpi.digits ?? 0, useGrouping: true }}
                  />
                </p>
                <p className={cn("mt-0.5 font-mono text-[10.5px]", kpi.good ? "text-emerald-300" : "text-rose-300")}>{kpi.delta}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.02] p-3">
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-semibold text-white">Trend</p>
                <p className="font-mono text-[10px] text-[#5f6f92]">last 12 weeks</p>
              </div>
              <div className="relative mt-2 h-[120px] md:h-[140px]">
                <svg viewBox="0 0 600 180" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
                  <defs>
                    <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563ff" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#2563ff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2563ff" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                  {[0.25, 0.5, 0.75].map((line) => (
                    <line key={line} x1="0" x2="600" y1={170 * line} y2={170 * line} stroke="rgba(138,148,184,0.12)" strokeDasharray="4 6" />
                  ))}
                  <motion.path
                    key={`area-${view.id}`}
                    d={chart.area}
                    fill="url(#hero-area)"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.3 }}
                  />
                  <motion.path
                    key={`line-${view.id}`}
                    d={chart.line}
                    fill="none"
                    stroke="url(#hero-line)"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease }}
                  />
                </svg>
                <motion.span
                  key={`dot-${view.id}`}
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22d3ee] shadow-[0_0_0_4px_rgba(34,211,238,0.2),0_0_16px_#22d3ee]"
                  style={{ left: `${(chart.end[0] / 600) * 100}%`, top: `${(chart.end[1] / 180) * 100}%` }}
                  initial={reduce ? false : { opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.3 }}
                />
              </div>
            </div>

            <div className="hidden rounded-xl border border-white/8 bg-white/[0.02] p-3 lg:block">
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-semibold text-white">Agent activity</p>
                <Sparkles className="size-3.5 text-[#7dd3fc]" />
              </div>
              <ul className="mt-2.5 grid gap-2">
                {view.feed.map((entry, entryIndex) => (
                  <motion.li
                    key={`${view.id}-${entryIndex}`}
                    initial={reduce ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + entryIndex * 0.35, duration: 0.4, ease }}
                    className="flex gap-2.5 rounded-lg border border-white/6 bg-white/[0.02] px-2.5 py-2"
                  >
                    <span className="font-mono text-[10px] text-[#5f6f92]">{entry.time}</span>
                    <span className="text-[11.5px] leading-snug text-[#c5d2ea]">{entry.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-2.5 hidden overflow-hidden rounded-xl border border-white/8 sm:block">
            {view.rows.map((row, rowIndex) => (
              <motion.div
                key={`${view.id}-${row.name}`}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + rowIndex * 0.06, duration: 0.35, ease }}
                className={cn("grid grid-cols-[1fr_auto_6rem] items-center gap-4 px-3 py-2.5 text-[12px]", rowIndex > 0 && "border-t border-white/6")}
              >
                <span className="flex items-center gap-2 truncate text-white">
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      row.state === "live" && "bg-emerald-400 shadow-[0_0_8px_#34d399]",
                      row.state === "warm" && "bg-amber-300 shadow-[0_0_8px_#fcd34d]",
                      row.state === "idle" && "bg-white/30",
                    )}
                  />
                  {row.name}
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#9aabc9]">{row.tag}</span>
                <span className="text-right font-mono text-[11.5px] text-[#c5d2ea] tabular-nums">{row.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
