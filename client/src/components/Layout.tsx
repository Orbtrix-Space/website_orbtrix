import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

/** Scroll to the top on route change, or to the #hash target if there is one. */
function useScrollOnRoute() {
  const [location] = useLocation();
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      const el = hash ? document.getElementById(decodeURIComponent(hash)) : null;
      if (el) el.scrollIntoView({ block: "start" });
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    });
    return () => cancelAnimationFrame(raf);
  }, [location]);
}

/** Feed the cursor position to whichever .card is under it, for the glow. */
function useCardGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(".card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export function Layout({ children }: { children: ReactNode }) {
  useScrollOnRoute();
  useCardGlow();
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ThemeToggle />
    </div>
  );
}
