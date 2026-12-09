import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Starfield } from "@/components/hero/starfield";
import { SectionTitle } from "@/components/section-heading";

const promises = ["A first slice, not a slide deck", "The code, content, and data stay yours", "Web to app, one team"];

export function Cta() {
  return (
    <section className="cta-blend pt-8">
      <div className="on-dark relative isolate overflow-hidden border-t border-white/10 bg-[#040714] px-6 pt-24 pb-44 text-center text-white md:pt-36 md:pb-64">
        <Starfield className="pointer-events-none absolute inset-0 -z-10 size-full opacity-70" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(37,99,255,0.22),transparent_70%)]" />
        <div aria-hidden className="cta-floor" />
        <div aria-hidden className="cta-horizon" />
        <div aria-hidden className="cta-arc" />

        <div className="relative mx-auto max-w-3xl">
          <span className="eyebrow !border-[#22d3ee]/25 !bg-[#22d3ee]/[0.06] !text-[#7dd3fc]">
            <span className="eyebrow-dot" />
            11 · Next
          </span>
          <SectionTitle
            title="Ship the next system."
            accent="next system."
            className="mt-6 text-[clamp(44px,7vw,92px)] leading-[0.98]"
          />
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#a9b8da] md:text-lg">
            Tell us what has to stay standing. We&apos;ll answer with a first slice, not a slide deck.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-primary hero-cta !px-7 !py-4 !text-[15px]">
              Start a project
              <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/tools" className="btn !rounded-xl !border !border-white/15 !bg-white/[0.05] !px-6 !py-4 !text-[15px] text-white backdrop-blur-md hover:!bg-white/[0.1]">
              Try a free tool
            </Link>
            <Link href="/work" className="btn !rounded-xl !border !border-white/15 !bg-white/[0.05] !px-6 !py-4 !text-[15px] text-white backdrop-blur-md hover:!bg-white/[0.1]">
              View the work
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#b7c3e0]">
            {promises.map((line) => (
              <li key={line} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-[#22d3ee]/15 text-[#22d3ee]">
                  <Check size={12} strokeWidth={3} />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
