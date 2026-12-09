import { services, stackGroups } from "@/lib/content";
import { serviceIcons } from "@/lib/icons";

const tools = stackGroups.flatMap((group) => group.items);

export function Marquee() {
  const systems = [...services, ...services];
  const stack = [...tools, ...tools];
  return (
    <section aria-label="What we build" className="relative py-10 md:py-14">
      <p className="mb-7 px-4 text-center font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
        Eleven systems · fifty more beside them · one stack
      </p>
      <div className="marquee-host fade-x grid gap-4 overflow-hidden" aria-hidden>
        <div className="marquee-track items-center !gap-4">
          {systems.map((item, index) => {
            const Icon = serviceIcons[item.icon];
            return (
              <span
                key={`${item.title}-${index}`}
                className="glass flex items-center gap-3 rounded-2xl py-2.5 pr-5 pl-2.5 font-display text-lg font-medium tracking-[-0.02em] whitespace-nowrap"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563ff,#22d3ee)] text-white shadow-[0_8px_20px_-8px_rgba(37,99,255,0.9)]">
                  <Icon size={17} strokeWidth={1.8} />
                </span>
                {item.title}
              </span>
            );
          })}
        </div>
        <div className="marquee-track marquee-reverse items-center !gap-3 ![animation-duration:48s]">
          {stack.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-[12px] tracking-[0.06em] whitespace-nowrap text-muted"
            >
              <span className="size-1.5 rounded-full bg-[#22d3ee]/70" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
