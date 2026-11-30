import { useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

/* ==========================================================================
   Hero visual: Earth, a ring of E-Nodes linked to each other, and customer
   satellites on a lower orbit that connect to the nearest node.
   Positions are written to the DOM each frame (no React re-render).
   Reduced motion gets a still frame.
   ========================================================================== */

const C = 300; // centre of a 600 x 600 box
const TILT = (-16 * Math.PI) / 180;
const SQUASH = 0.36;

const NODE_R = 236;
const NODES = 6;
const SAT_R = 168;
const SATS = 3;

function project(r: number, a: number) {
  const x = r * Math.cos(a);
  const y = r * Math.sin(a) * SQUASH;
  return {
    x: C + x * Math.cos(TILT) - y * Math.sin(TILT),
    y: C + x * Math.sin(TILT) + y * Math.cos(TILT),
    front: Math.sin(a) > 0,
  };
}

function ring(r: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const p = project(r, (i / 96) * Math.PI * 2);
    pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function Constellation({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const sats = useRef<(SVGCircleElement | null)[]>([]);
  const links = useRef<(SVGLineElement | null)[]>([]);
  const ups = useRef<(SVGLineElement | null)[]>([]);

  const draw = (t: number) => {
    const nodePos = Array.from({ length: NODES }, (_, i) => project(NODE_R, t * 0.00006 + (i / NODES) * Math.PI * 2));
    nodePos.forEach((p, i) => {
      const g = nodes.current[i];
      if (g) {
        g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        g.style.opacity = p.front ? "1" : "0.35";
      }
      const next = nodePos[(i + 1) % NODES];
      const l = links.current[i];
      if (l) {
        l.setAttribute("x1", p.x.toFixed(1));
        l.setAttribute("y1", p.y.toFixed(1));
        l.setAttribute("x2", next.x.toFixed(1));
        l.setAttribute("y2", next.y.toFixed(1));
        l.style.opacity = p.front || next.front ? "0.5" : "0.15";
      }
    });

    for (let i = 0; i < SATS; i++) {
      const s = project(SAT_R, t * 0.00016 + (i / SATS) * Math.PI * 2 + 0.6);
      const c = sats.current[i];
      if (c) {
        c.setAttribute("cx", s.x.toFixed(1));
        c.setAttribute("cy", s.y.toFixed(1));
        c.style.opacity = s.front ? "1" : "0.4";
      }
      let best = nodePos[0];
      let bestD = Infinity;
      for (const n of nodePos) {
        const d = (n.x - s.x) ** 2 + (n.y - s.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = n;
        }
      }
      const u = ups.current[i];
      if (u) {
        u.setAttribute("x1", s.x.toFixed(1));
        u.setAttribute("y1", s.y.toFixed(1));
        u.setAttribute("x2", best.x.toFixed(1));
        u.setAttribute("y2", best.y.toFixed(1));
        // Pulse each link on its own phase.
        const pulse = 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.002 + i * 2.1));
        u.style.opacity = (s.front ? pulse : pulse * 0.3).toFixed(2);
      }
    }
  };

  useAnimationFrame((t) => {
    if (!reduce) draw(t);
  });

  return (
    <svg
      viewBox="0 0 600 600"
      className={`theme-invert ${className}`}
      aria-hidden="true"
      ref={() => {
        if (reduce) requestAnimationFrame(() => draw(0));
      }}
    >
      <defs>
        <radialGradient id="earth" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#262626" />
          <stop offset="60%" stopColor="#0D0D0D" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#8A8A8A" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <polyline points={ring(SAT_R)} fill="none" stroke="rgba(255,255,255,0.08)" />
      <polyline points={ring(NODE_R)} fill="none" stroke="rgba(255,255,255,0.22)" />
      <polyline points={ring(286)} fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 6" />

      <circle cx={C} cy={C} r="150" fill="url(#halo)" />
      <circle cx={C} cy={C} r="104" fill="url(#earth)" stroke="url(#rim)" strokeWidth="1.2" />

      {Array.from({ length: NODES }).map((_, i) => (
        <line key={`l${i}`} ref={(el) => (links.current[i] = el)} stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 4" />
      ))}
      {Array.from({ length: SATS }).map((_, i) => (
        <line key={`u${i}`} ref={(el) => (ups.current[i] = el)} stroke="url(#rim)" strokeWidth="1.4" />
      ))}
      {Array.from({ length: NODES }).map((_, i) => (
        <g key={`n${i}`} ref={(el) => (nodes.current[i] = el)}>
          <circle r="11" fill="#FFFFFF" opacity="0.08" />
          <rect x="-4.5" y="-4.5" width="9" height="9" rx="1.5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      ))}
      {Array.from({ length: SATS }).map((_, i) => (
        <circle key={`s${i}`} ref={(el) => (sats.current[i] = el)} r="3.5" fill="#FFFFFF" />
      ))}
    </svg>
  );
}
