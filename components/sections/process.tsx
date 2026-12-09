"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Hammer, PenTool, Rocket, type LucideIcon } from "lucide-react";
import { steps } from "@/lib/content";
import { Eyebrow, SectionTitle } from "@/components/section-heading";

gsap.registerPlugin(ScrollTrigger);

const extras: { icon: LucideIcon; deliver: string[] }[] = [
  { icon: Compass, deliver: ["Stakeholder map", "Current-system audit", "The number we watch"] },
  { icon: PenTool, deliver: ["Pages & data model", "Roles & permissions", "Clickable prototype"] },
  { icon: Hammer, deliver: ["Weekly live slices", "Dashboard wired early", "Reviews & tests"] },
  { icon: Rocket, deliver: ["Production release", "Editor & admin training", "Next-release roadmap"] },
];

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-step]");
        const items = gsap.utils.toArray<HTMLElement>("[data-step-index]");
        gsap.set(panels, { autoAlpha: 0, y: 80, scale: 0.94, rotateX: -12 });
        gsap.set(panels[0], { autoAlpha: 1, y: 0, scale: 1, rotateX: 0 });
        gsap.set(items, { opacity: 0.4 });
        gsap.set(items[0], { opacity: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=280%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });

        panels.forEach((panel, index) => {
          if (index === 0) return;
          timeline
            .to(panels[index - 1], { autoAlpha: 0, y: -70, scale: 0.9, rotateX: 10, duration: 0.35 }, index)
            .to(items[index - 1], { opacity: 0.4, duration: 0.4 }, index)
            .to(panel, { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: 0.45 }, index + 0.2)
            .to(items[index], { opacity: 1, duration: 0.4 }, index)
            .to("[data-process-bar]", { scaleY: (index + 1) / panels.length, duration: 0.5 }, index);
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-[60%] hidden size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.18),transparent_65%)] lg:block" />

      <div className="shell relative hidden min-h-[100svh] items-center py-24 lg:flex">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>04 · Process</Eyebrow>
            <SectionTitle title="Four movements. One system." accent="One system." className="mt-5" />
            <div className="relative mt-10 pl-8">
              <span className="absolute top-2 bottom-2 left-[11px] w-px bg-[var(--line)]" />
              <span
                data-process-bar
                className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-[linear-gradient(180deg,#2563ff,#22d3ee)] shadow-[0_0_12px_#22d3ee]"
                style={{ transform: "scaleY(0.25)" }}
              />
              <div className="grid gap-6">
                {steps.map((step, index) => {
                  const Icon = extras[index].icon;
                  return (
                    <div key={step.index} data-step-index className="relative flex items-center gap-4">
                      <span className="absolute -left-8 grid size-6 place-items-center rounded-full border border-[#22d3ee]/60 bg-[var(--bg)]">
                        <span className="size-2 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" />
                      </span>
                      <Icon size={18} className="text-[#2563ff] dark:text-[#22d3ee]" />
                      <span className="font-mono text-sm text-muted">{step.index}</span>
                      <span className="font-display text-2xl font-semibold tracking-[-0.03em]">{step.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative h-[460px] [perspective:1400px]">
            {steps.map((step, index) => {
              const extra = extras[index];
              const Icon = extra.icon;
              return (
                <article
                  key={step.index}
                  data-step
                  className={`absolute inset-0 flex flex-col overflow-hidden rounded-[32px] border border-line bg-[color-mix(in_srgb,var(--bg)_90%,#2563ff)] p-10 shadow-[var(--shadow)] ${index === 0 ? "" : "opacity-0"}`}
                >
                  <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.25),transparent_65%)]" />
                  <span aria-hidden className="numeral-outline absolute -right-2 -bottom-10 font-display text-[220px] leading-none font-bold tracking-[-0.08em]">
                    {step.index}
                  </span>
                  <div className="relative flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_12px_30px_-10px_rgba(37,99,255,0.9)]">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                      Step {step.index} / 0{steps.length}
                    </span>
                  </div>
                  <h3 className="relative mt-auto font-display text-6xl font-bold tracking-[-0.05em]">{step.title}</h3>
                  <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-muted">{step.text}</p>
                  <ul className="relative mt-7 flex flex-wrap gap-2">
                    {extra.deliver.map((item) => (
                      <li key={item} className="rounded-full border border-line bg-[var(--bg)]/60 px-3.5 py-1.5 text-[13px] font-medium backdrop-blur">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="shell py-20 lg:hidden">
        <Eyebrow>04 · Process</Eyebrow>
        <SectionTitle title="Four movements. One system." accent="One system." className="mt-5" />
        <ol className="relative mt-10 grid gap-5 pl-9">
          <span className="absolute top-3 bottom-3 left-[13px] w-px bg-[linear-gradient(180deg,#2563ff,#22d3ee,transparent)]" />
          {steps.map((step, index) => {
            const extra = extras[index];
            const Icon = extra.icon;
            return (
              <li key={step.index} className="relative">
                <span className="absolute top-6 -left-9 grid size-7 place-items-center rounded-full bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white">
                  <Icon size={13} />
                </span>
                <article className="glass rounded-[24px] p-6">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#2563ff] uppercase dark:text-[#22d3ee]">Step {step.index}</p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {extra.deliver.map((item) => (
                      <li key={item} className="rounded-full border border-line px-3 py-1 text-xs">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
