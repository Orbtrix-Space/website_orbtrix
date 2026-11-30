import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Corners } from "@/components/fx";

/* ==========================================================================
   How it works: three steps beside a live diagram.
     your satellite --data--> E-Node --decision--> your satellite
                                 '----status----> DISHA
   One 6 s cycle, three 2 s beats. Packets ride native <animateMotion>; the
   step highlight reads the SVG clock, so list and drawing stay in sync.
   ========================================================================== */

export const STEPS = [
  { title: "Connect", body: "Fit the Orbtrix terminal, designed for satellites down to 3U to 4U." },
  { title: "Ask", body: "Your satellite calls Orbtrix models, or your own, through an API." },
  { title: "Act", body: "The decision comes back in orbit. You stay in control through DISHA." },
];

const CYCLE = 6;
const W = 640;
const H = 340;
const SAT = { x: 110, y: 230 };
const NODE = { x: 320, y: 96 };
const DISHA = { x: 530, y: 230 };

const UP = `M ${SAT.x + 6} ${SAT.y - 20} C 140 130, 220 96, ${NODE.x - 30} ${NODE.y}`;
const DOWN = `M ${NODE.x - 16} ${NODE.y + 24} C 262 180, 196 236, ${SAT.x + 28} ${SAT.y + 4}`;
const SIDE = `M ${NODE.x + 30} ${NODE.y + 6} C 410 116, 486 160, ${DISHA.x - 22} ${DISHA.y - 20}`;

const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export function FlowDiagram() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(wrap, { once: true, amount: 0.3 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    if (!inView || reduce) {
      el.pauseAnimations();
      return;
    }
    el.setCurrentTime(0);
    el.unpauseAnimations();
    const id = window.setInterval(() => setActive(Math.floor((el.getCurrentTime() % CYCLE) / 2)), 120);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const lit = (i: number) => !!reduce || active === i;

  return (
    <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
      <ol className="flex flex-col gap-3">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            className="rounded-2xl border p-6"
            animate={{
              borderColor: lit(i) ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.08)",
              backgroundColor: lit(i) ? "rgba(255,255,255,0.04)" : "rgba(10,10,10,0)",
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-baseline gap-4">
              <span className="index">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg font-semibold">{s.title}.</h3>
                <p className="mt-1 text-pretty text-[0.95rem]">{s.body}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>

      <div
        ref={wrap}
        className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface"
        style={{ aspectRatio: `${W} / ${H}` }}
        role="img"
        aria-label="Your satellite sends data to an Orbtrix E-Node and gets a decision back in orbit. DISHA keeps you in control."
      >
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <Corners className="m-3 border-white/40" />
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="flow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#9A9A9A" />
            </linearGradient>
          </defs>

          <path d={`M -20 ${H + 20} Q ${W / 2} ${H - 70} ${W + 20} ${H + 20}`} fill="none" stroke="rgb(var(--c-ink)/0.12)" />
          {[{ x: 170, y: 46 }, { x: 470, y: 46 }].map((p) => (
            <g key={p.x}>
              <line x1={p.x} y1={p.y} x2={NODE.x} y2={NODE.y} stroke="rgba(255,255,255,0.14)" strokeDasharray="2 5" />
              <rect x={p.x - 4} y={p.y - 4} width="8" height="8" rx="1.5" fill="none" stroke="rgba(255,255,255,0.25)" />
            </g>
          ))}

          <motion.path
            d={UP}
            fill="none"
            stroke="url(#flow)"
            strokeWidth="1.6"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: inView ? 1 : 0, opacity: lit(0) || lit(1) ? 1 : 0.3 }}
            transition={{ pathLength: { duration: 1.1 }, opacity: { duration: 0.4 } }}
          />
          <motion.path
            d={DOWN}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: inView ? 1 : 0, opacity: lit(2) ? 1 : 0.25 }}
            transition={{ pathLength: { duration: 1.1, delay: 0.4 }, opacity: { duration: 0.4 } }}
          />
          <motion.path
            d={SIDE}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            animate={{ opacity: inView ? (lit(2) ? 0.9 : 0.3) : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* Your satellite */}
          <g transform={`translate(${SAT.x} ${SAT.y})`}>
            <rect x="-38" y="-6" width="22" height="12" rx="1" fill="none" stroke="rgba(255,255,255,0.4)" />
            <rect x="16" y="-6" width="22" height="12" rx="1" fill="none" stroke="rgba(255,255,255,0.4)" />
            <rect x="-12" y="-10" width="24" height="20" rx="2" fill="#000000" stroke="#FFFFFF" strokeWidth="1.3" />
            <motion.circle
              cx="6"
              cy="-15"
              r="3"
              fill="#FFFFFF"
              animate={{ scale: lit(0) && !reduce ? [1, 1.7, 1] : 1 }}
              transition={{ duration: 1, repeat: lit(0) && !reduce ? Infinity : 0 }}
            />
          </g>

          {/* E-Node */}
          <g transform={`translate(${NODE.x} ${NODE.y})`}>
            <motion.circle
              r="36"
              fill="#FFFFFF"
              animate={{ opacity: lit(1) ? [0.08, 0.3, 0.08] : 0.08 }}
              transition={{ duration: 1.4, repeat: lit(1) && !reduce ? Infinity : 0 }}
            />
            <rect x="-22" y="-16" width="44" height="32" rx="4" fill="#000000" stroke="url(#flow)" strokeWidth="1.5" />
            <rect x="-11" y="-6" width="22" height="12" rx="1" fill="none" stroke="#FFFFFF" strokeWidth="0.9" />
          </g>

          {/* DISHA */}
          <g transform={`translate(${DISHA.x} ${DISHA.y})`}>
            <rect x="-24" y="-16" width="48" height="32" rx="4" fill="#000000" stroke="#FFFFFF" strokeWidth="1.3" />
            <polyline points="-13,6 -5,-2 3,3 13,-7" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          </g>

          {inView && !reduce && (
            <>
              <circle r="4.5" fill="#FFFFFF">
                <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.12;0.48;1" calcMode="linear" path={UP} />
              </circle>
              <circle r="4.5" fill="#FFFFFF">
                <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.68;0.95;1" calcMode="linear" path={DOWN} />
              </circle>
              <circle r="3" fill="#FFFFFF">
                <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.7;0.97;1" calcMode="linear" path={SIDE} />
              </circle>
            </>
          )}
        </svg>

        <Label at={pct(SAT.x, SAT.y + 32)} text="Your satellite" on={lit(0)} />
        <Label at={pct(NODE.x, NODE.y + 46)} text="E-Node" on={lit(1)} />
        <Label at={pct(DISHA.x, DISHA.y + 32)} text="DISHA" on={lit(2)} />
      </div>
    </div>
  );
}

function Label({ at, text, on }: { at: { left: string; top: string }; text: string; on: boolean }) {
  return (
    <motion.span
      className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-[clamp(0.65rem,1.5vw,0.85rem)] font-medium"
      style={at}
      animate={{ color: on ? "#FFFFFF" : "#6B6B6B" }}
    >
      {text}
    </motion.span>
  );
}
