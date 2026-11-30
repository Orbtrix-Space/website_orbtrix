import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";

/* ==========================================================================
   Effects kit. Decorative layers and text effects, all aria-hidden where
   decorative, all calm under prefers-reduced-motion.
   ========================================================================== */

/** Fine technical grid that fades out toward the edges. */
export function GridBackdrop({ className = "", fade = "ellipse_at_center" }: { className?: string; fade?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-grid pointer-events-none absolute inset-0 ${className}`}
      style={{
        maskImage: `radial-gradient(${fade.replace(/_/g, " ")}, black 20%, transparent 75%)`,
        WebkitMaskImage: `radial-gradient(${fade.replace(/_/g, " ")}, black 20%, transparent 75%)`,
      }}
    />
  );
}

/** A soft, angled beam of light that sweeps in once. */
export function Spotlight({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 3787 2842"
      fill="none"
      className={`pointer-events-none absolute z-0 h-[169%] w-[138%] lg:w-[84%] ${className}`}
      initial={{ opacity: 0, x: -60, y: -40 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <g filter="url(#spot)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="#FFFFFF"
          fillOpacity="0.07"
        />
      </g>
      <defs>
        <filter id="spot" x="0.860352" y="0.838989" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur" />
        </filter>
      </defs>
    </motion.svg>
  );
}

/** Text split into words; each word takes the brand colour under the cursor. */
export function HoverWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="hw">{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/** Headline that resolves word by word, from blur to sharp. */
export function WordsIn({
  text,
  accentFrom,
  className = "",
  delay = 0,
}: {
  text: string;
  /** Index of the first word drawn in the brand gradient. */
  accentFrom?: number;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className={`hw inline-block ${accentFrom !== undefined && i >= accentFrom ? "text-gradient" : ""}`}
            initial={{ opacity: 0, filter: "blur(10px)", y: 12 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.5, delay: delay + i * 0.05, ease: [0.23, 1, 0.32, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. */
export function ScrollLit({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <LitWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
            {w}
          </LitWord>
        ))}
      </span>
    </p>
  );
}

function LitWord({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span className="hw inline-block text-ink" style={{ opacity: still ? 1 : opacity }}>
      {children}&nbsp;
    </motion.span>
  );
}

/** A lamp of light that opens above a heading. */
export function Lamp({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex h-72 justify-center">
        {/* Fixed width, grown with scaleX: a transform stays off the layout path. */}
        <motion.div
          initial={{ scaleX: 0.22, opacity: 0.4 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          className="absolute top-24 h-px w-[min(36rem,90vw)] bg-gradient-to-r from-transparent via-white to-transparent"
        />
        <motion.div
          initial={{ scaleX: 0.27, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          className="absolute top-24 h-40 w-[min(30rem,80vw)] rounded-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at top, rgba(255,255,255,0.22), transparent 70%)" }}
        />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Endless horizontal row of items. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <ul className="marquee flex w-max gap-4 py-2">
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-4 whitespace-nowrap rounded-full border border-line-strong bg-surface/60 px-6 py-3 text-lg text-ink"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** HUD corner brackets around a frame. Parent must be relative. */
export function Corners({ className = "border-white/40" }: { className?: string }) {
  const c = `pointer-events-none absolute h-3 w-3 ${className}`;
  return (
    <span aria-hidden="true">
      <span className={`${c} left-0 top-0 border-l border-t`} />
      <span className={`${c} right-0 top-0 border-r border-t`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} />
      <span className={`${c} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}

/** Small monospaced label, e.g. [ 01 ] HOW IT WORKS */
export function Tag({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label-mono ${className}`}>
      {n && <span className="text-white">[ {n} ]&nbsp;&nbsp;</span>}
      {children}
    </p>
  );
}

/** Vertical beam that fills as its column scrolls past. */
export function TracingBeam({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="relative pl-10 sm:pl-16">
      <div aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-px bg-line sm:left-6" />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-3 top-0 w-px origin-top bg-white sm:left-6"
        style={{ scaleY }}
      />
      {children}
    </div>
  );
}
