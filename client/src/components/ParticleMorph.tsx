import { useEffect, useRef, type RefObject } from "react";
import { particleMorph, type ParticleMorphOptions } from "./particleMorphEngine";

/* ==========================================================================
   The particle field. Particles assemble into a form and can morph into
   another: on the home page, the constellation becomes the headline as the
   page scrolls. Decorative, so hidden from assistive tech: keep the real
   text in the page.
   The engine is particleMorphEngine.js, with its types in particleMorphEngine.d.ts.
   ========================================================================== */

export interface ParticleMorphProps extends Omit<ParticleMorphOptions, "scrub"> {
  className?: string;
  /**
   * The tall element whose scroll drives the morph from the first form to the second.
   * The canvas must sit in a sticky stage inside it.
   */
  scrub?: RefObject<HTMLElement | null>;
}

export function ParticleMorph({ className = "", scrub, color = "currentColor", ...options }: ParticleMorphProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  // Built once. The engine owns its frame loop and its resize, scroll and pointer handling.
  useEffect(() => {
    if (!canvas.current) return;
    const field = particleMorph(canvas.current, { ...options, color, scrub: scrub?.current ?? undefined });
    return () => field.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* currentColor: the particles take the text colour, so they follow the theme. */
  return <canvas ref={canvas} className={`text-ink ${className}`} aria-hidden="true" />;
}
