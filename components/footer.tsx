import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navLinks, services, socials } from "@/lib/content";
import { Mark } from "@/components/mark";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

const linkClass = "!text-[#a9b8da] transition-colors hover:!text-white";

export function Footer() {
  const contacts = [
    { href: `mailto:${site.email}`, label: site.email, external: false },
    { href: socials.phone, label: socials.phoneLabel, external: true },
    { href: socials.whatsapp, label: "WhatsApp", external: true },
    { href: socials.facebook, label: "Facebook", external: true },
    { href: socials.instagram, label: "Instagram", external: true },
  ];

  return (
    <footer className="site-footer on-dark relative isolate overflow-hidden bg-[#040714] text-white">
      <div aria-hidden className="footer-glow" />
      <div aria-hidden className="footer-arc" />
      <div aria-hidden className="footer-grid" />

      <div className="footer-body shell relative grid gap-12 pt-24 pb-14 md:grid-cols-12 md:pt-32">
        <div className="md:col-span-4">
          <Link href="/#top" className="flex items-center gap-3 font-display text-2xl font-bold tracking-[-0.04em]">
            <Mark size={48} className="rounded-xl shadow-[0_0_32px_-6px_rgba(37,99,255,0.9)]" />
            sydrek
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8ea0c4]">
            Websites, CRMs, ERPs, dashboards, and mobile apps — engineered for what&apos;s next.
          </p>
          <SocialLinks light className="mt-6" />
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/25 bg-[#22d3ee]/[0.06] px-4 py-2 text-sm text-[#7dd3fc] transition-colors hover:border-[#22d3ee]/50 hover:text-white"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#22d3ee]/70" />
              <span className="relative size-2 rounded-full bg-[#22d3ee]" />
            </span>
            Start a project
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
          <div>
            <p className="footer-label">Explore</p>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className={linkClass}>
                  Selected work
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-label">Services</p>
            <ul className="mt-5 grid gap-2.5 text-sm text-[#7586aa]">
              {services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {contacts.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={linkClass}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="!text-[#a9b8da]">{site.address}</li>
              <li>
                <Link href="/contact" className={linkClass}>
                  Start a project
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p aria-hidden className="footer-word">
        sydrek
      </p>

      <div className="relative border-t border-white/10 bg-[#040714]/70 backdrop-blur-sm">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 font-mono text-[11px] tracking-[0.08em] text-[#7586aa] uppercase">
          <span>© {new Date().getFullYear()} Sydrek</span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/refunds" className="transition-colors hover:text-white">
              Exchange &amp; refund
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
            <a href="/brand-lab/index.html" className="transition-colors hover:text-white">
              Brand lab
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-8 place-items-center rounded-full border border-white/15 text-[#a9b8da] transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowUp className="size-3.5" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
