"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider, useTheme } from "next-themes";
import { Toaster } from "sonner";
import "lenis/dist/lenis.css";
import "sonner/dist/styles.css";

function ToastHost() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme === "light" ? "light" : "dark"}
      position="bottom-center"
      toastOptions={{
        style: {
          background: "var(--glass)",
          color: "var(--fg)",
          border: "1px solid var(--line)",
          backdropFilter: "blur(18px)",
          borderRadius: "999px",
        },
      }}
    />
  );
}

function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        autoRaf: false,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.__sydrekLenis = lenis;

      const onAnchor = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const link = (event.target as Element | null)?.closest?.("a[href*='#']");
        if (!(link instanceof HTMLAnchorElement)) return;
        const url = new URL(link.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = url.hash === "#top" ? 0 : document.querySelector<HTMLElement>(decodeURIComponent(url.hash));
        if (target === null) return;
        event.preventDefault();
        history.pushState(null, "", url.hash);
        requestAnimationFrame(() =>
          lenis.scrollTo(target, { offset: -88, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4), force: true }),
        );
      };
      document.addEventListener("click", onAnchor, true);

      cleanup = () => {
        document.removeEventListener("click", onAnchor, true);
        gsap.ticker.remove(tick);
        lenis.destroy();
        delete window.__sydrekLenis;
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting)),
      { rootMargin: "160px 0px" },
    );
    document.querySelectorAll("main section").forEach((section) => watcher.observe(section));
    return () => watcher.disconnect();
  }, [pathname]);

  return children;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="sydrek-theme">
      <SmoothScroll>
        {children}
        <ToastHost />
      </SmoothScroll>
    </ThemeProvider>
  );
}
