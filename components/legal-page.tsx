import Link from "next/link";
import type { LegalSection } from "@/lib/legal";
import { site } from "@/lib/site";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
  relatedHref: string;
  relatedLabel: string;
};

export function LegalPage({ eyebrow, title, intro, updated, sections, relatedHref, relatedLabel }: LegalPageProps) {
  return (
    <section className="shell pt-32 pb-24">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] tracking-[0.16em] text-[#2563ff] uppercase dark:text-[#22d3ee]">{eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl tracking-[-0.045em] md:text-7xl">{title}</h1>
        <p className="mt-5 text-muted">{intro}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Last updated · {updated}</p>
      </div>

      <div className="mt-14 grid gap-10 max-w-3xl">
        {sections.map((section) => (
          <article key={section.title} className="border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-[-0.03em] md:text-3xl">{section.title}</h2>
            <div className="mt-4 grid gap-4 text-[15px] leading-relaxed text-muted">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="grid gap-2 pl-5 list-disc marker:text-[#2563ff] dark:marker:text-[#22d3ee]">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-line pt-8 text-sm">
        <Link href={relatedHref} className="text-[#2563ff] hover:underline dark:text-[#22d3ee]">
          {relatedLabel}
        </Link>
        <span className="text-muted">·</span>
        <a href={`mailto:${site.email}`} className="text-muted hover:text-fg">
          {site.email}
        </a>
        <span className="text-muted">·</span>
        <Link href="/contact" className="text-muted hover:text-fg">
          Contact
        </Link>
      </div>
    </section>
  );
}
