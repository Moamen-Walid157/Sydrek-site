"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { ArrowRight, ArrowUpRight, GitBranch, Rocket, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeroConsole } from "@/components/hero/console";
import { Starfield } from "@/components/hero/starfield";
import { cn, ease } from "@/lib/utils";

const words = ["websites", "CRMs", "ERPs", "dashboards", "AI agents", "mobile apps"];

const specs = [
  { k: "11", v: "core systems" },
  { k: "50+", v: "builds beside them" },
  { k: "1", v: "studio, web to app" },
];

const chips: { icon: LucideIcon; title: string; meta: string; className: string; depth: number; delay: number }[] = [
  { icon: Rocket, title: "Deployed v2.14", meta: "eu-west-1 · 240ms", className: "-left-44 top-[18%]", depth: 26, delay: 1.1 },
  { icon: GitBranch, title: "Lead → CRM", meta: "synced in 0.4s", className: "-left-48 top-[62%]", depth: 40, delay: 1.3 },
  { icon: Zap, title: "Lighthouse 100", meta: "performance · SEO", className: "-right-44 top-[28%]", depth: 34, delay: 1.2 },
  { icon: ShieldCheck, title: "Roles & audit", meta: "every action logged", className: "-right-48 top-[70%]", depth: 22, delay: 1.4 },
];

const rise: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease, delay } }),
};

function useBootDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const finished = () => {
      const boot = document.getElementById("boot");
      return !boot || boot.classList.contains("is-leave");
    };
    const observer = new MutationObserver(() => {
      if (!finished()) return;
      setDone(true);
      observer.disconnect();
    });
    const frame = requestAnimationFrame(() => {
      if (finished()) setDone(true);
      else observer.observe(document.body, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return done;
}

export function Hero() {
  const reduce = useReducedMotion();
  const ready = useBootDone();
  const sectionRef = useRef<HTMLElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 0.4], [26, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.4], [0.92, 1]);
  const copyY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-18%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.3);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const spotX = useTransform(smoothX, (value) => `${value * 100}%`);
  const spotY = useTransform(smoothY, (value) => `${value * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX} ${spotY}, rgba(56,132,255,0.16), transparent 70%)`;

  useEffect(() => {
    if (!ready || reduce) return;
    const timer = window.setInterval(() => setWordIndex((value) => (value + 1) % words.length), 2600);
    return () => window.clearInterval(timer);
  }, [ready, reduce]);

  useEffect(() => {
    const sizer = sizerRef.current;
    if (!sizer) return;
    const observer = new ResizeObserver(() => {
      setWidths(Array.from(sizer.children, (child) => (child as HTMLElement).offsetWidth));
    });
    observer.observe(sizer);
    return () => observer.disconnect();
  }, []);

  const state = ready ? "show" : "hidden";
  const word = words[wordIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#040714] text-white [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - box.left) / box.width);
        pointerY.set((event.clientY - box.top) / box.height);
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,#0b1640_0%,#040714_60%)]" />
        <Starfield className="absolute inset-0 size-full opacity-80" />
        <div className="hero-ceiling" />
        <div className="hero-aurora hero-aurora-a" />
        <div className="hero-aurora hero-aurora-b" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      </div>

      <motion.div style={reduce ? undefined : { y: copyY, opacity: copyFade }} className="shell relative z-10 pt-32 text-center md:pt-40">
        <motion.div variants={rise} initial="hidden" animate={state} custom={0} className="flex justify-center">
          <Link href="/#systems" className="hero-badge group">
            <span className="rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
              New
            </span>
            <span className="text-[13px] text-[#c9d6f5]">AI-native software studio</span>
            <ArrowRight className="size-3.5 text-[#7dd3fc] transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <h1 className="mx-auto mt-7 max-w-[16ch] font-display text-[clamp(42px,7.2vw,96px)] leading-[0.95] font-bold tracking-[-0.055em] sm:max-w-none">
          <span className="sr-only">Engineering websites, CRMs, ERPs, dashboards, AI agents and mobile apps as one system.</span>
          <motion.span aria-hidden variants={rise} initial="hidden" animate={state} custom={0.12} className="block">
            <span className="hero-title-white">Engineering</span>
            <br className="sm:hidden" />{" "}
            <span className="relative inline-block align-top">
              <motion.span
                className="inline-flex justify-center sm:justify-start"
                animate={widths[wordIndex] ? { width: widths[wordIndex] } : undefined}
                transition={{ duration: 0.6, ease }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={word}
                    className="hero-title-gradient inline-block pr-[0.04em] pb-[0.08em] whitespace-nowrap"
                    initial={{ opacity: 0, y: "45%", filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: "-45%", filter: "blur(12px)" }}
                    transition={{ duration: 0.55, ease }}
                  >
                    {word}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
              <span ref={sizerRef} className="pointer-events-none invisible absolute top-0 left-0 flex flex-col">
                {words.map((item) => (
                  <span key={item} className="w-fit pr-[0.04em] whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </span>
            </span>
          </motion.span>
          <motion.span aria-hidden variants={rise} initial="hidden" animate={state} custom={0.24} className="hero-title-white block">
            as one system.
          </motion.span>
        </h1>

        <motion.p
          variants={rise}
          initial="hidden"
          animate={state}
          custom={0.38}
          className="mx-auto mt-6 max-w-[620px] text-[15px] leading-relaxed text-[#a9b8da] md:text-lg"
        >
          Websites, CRMs, ERPs, dashboards, AI and mobile apps — designed, built, and wired together by one studio. Plus fifty more systems beside them.
        </motion.p>

        <motion.div variants={rise} initial="hidden" animate={state} custom={0.5} className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary hero-cta !px-6 !py-3.5 !text-[15px]">
            Start a project
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/#systems"
            className="btn !rounded-xl !border !border-white/15 !bg-white/[0.04] !px-6 !py-3.5 !text-[15px] text-white backdrop-blur-md hover:!bg-white/[0.08]"
          >
            Explore the systems
          </Link>
        </motion.div>

        <motion.ul
          variants={rise}
          initial="hidden"
          animate={state}
          custom={0.62}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-[#7f90b5] uppercase"
        >
          {specs.map((spec, specIndex) => (
            <li key={spec.v} className="flex items-center gap-6">
              {specIndex > 0 && <span className="hidden size-1 rounded-full bg-[#22d3ee]/60 sm:block" />}
              <span>
                <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white normal-case">{spec.k}</span> {spec.v}
              </span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <div className="relative mt-16 md:mt-24">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10">
          <div className="hero-horizon" />
          <div className="hero-arc" />
          <div className="hero-floor" />
          {[18, 31, 69, 82].map((left, beamIndex) => (
            <span key={left} className="hero-beam" style={{ left: `${left}%`, animationDelay: `${beamIndex * -1.7}s` }} />
          ))}
        </div>

        <div className="shell relative" style={{ perspective: "1600px" }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 140 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.4, ease, delay: 0.55 }}
            style={reduce ? undefined : { rotateX: tilt, scale: lift, transformOrigin: "50% 0%" }}
            className="relative mx-auto max-w-[1000px]"
          >
            <HeroConsole active={ready} />
            {chips.map((chip) => (
              <Chip key={chip.title} {...chip} ready={ready} reduce={Boolean(reduce)} x={smoothX} y={smoothY} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Chip({
  icon: Icon,
  title,
  meta,
  className,
  depth,
  delay,
  ready,
  reduce,
  x,
  y,
}: {
  icon: LucideIcon;
  title: string;
  meta: string;
  className: string;
  depth: number;
  delay: number;
  ready: boolean;
  reduce: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  const shiftX = useTransform(x, [0, 1], [depth, -depth]);
  const shiftY = useTransform(y, [0, 1], [depth * 0.6, -depth * 0.6]);
  return (
    <motion.div
      aria-hidden
      style={reduce ? undefined : { x: shiftX, y: shiftY }}
      className={cn("absolute z-20 hidden min-[1400px]:block", className)}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8, filter: "blur(8px)" }}
        animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : undefined}
        transition={{ duration: 0.8, ease, delay }}
      >
        <div className="hero-chip" style={{ animationDelay: `${-depth / 10}s` }}>
          <span className="grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,rgba(37,99,255,0.35),rgba(34,211,238,0.2))] text-[#7dd3fc]">
            <Icon className="size-4" />
          </span>
          <span className="text-left">
            <span className="block text-[13px] font-semibold text-white">{title}</span>
            <span className="block font-mono text-[10.5px] text-[#8ea0c4]">{meta}</span>
          </span>
          <span className="ml-1 size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </div>
      </motion.div>
    </motion.div>
  );
}
