"use client";

import { motion } from "motion/react";
import { cn, ease } from "@/lib/utils";

type Word = { text: string; accent: boolean };

function splitTitle(title: string, accent?: string): Word[] {
  const at = accent ? title.indexOf(accent) : -1;
  if (!accent || at < 0) return title.split(" ").map((text) => ({ text, accent: false }));
  const part = (value: string, on: boolean) =>
    value
      .split(" ")
      .filter(Boolean)
      .map((text) => ({ text, accent: on }));
  return [...part(title.slice(0, at), false), ...part(accent, true), ...part(title.slice(at + accent.length), false)];
}

export function SectionTitle({ title, accent, className }: { title: string; accent?: string; className?: string }) {
  const words = splitTitle(title, accent);
  return (
    <h2 className={cn("font-display text-[clamp(36px,5.2vw,64px)] leading-[1.02] font-bold tracking-[-0.045em]", className)}>
      <span className="sr-only">{title}</span>
      <span aria-hidden>
        {words.map((word, index) => (
          <span key={`${word.text}-${index}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={cn("inline-block", word.accent && "text-brand")}
              initial={{ y: "105%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: index * 0.05 }}
            >
              {word.text}
            </motion.span>
            {index < words.length - 1 && "\u00a0"}
          </span>
        ))}
      </span>
    </h2>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("eyebrow", className)}>
      <span className="eyebrow-dot" />
      {children}
    </span>
  );
}

export function SectionHeading({
  index,
  title,
  accent,
  text,
  align = "split",
}: {
  index: string;
  title: string;
  accent?: string;
  text: string;
  align?: "split" | "center";
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className={cn(center ? "max-w-3xl" : "max-w-2xl")}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          <Eyebrow>{index}</Eyebrow>
        </motion.div>
        <SectionTitle title={title} accent={accent} className="mt-5" />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className={cn("text-[15px] leading-relaxed text-muted md:text-base", center ? "max-w-xl" : "max-w-md")}
      >
        {text}
      </motion.p>
    </div>
  );
}
