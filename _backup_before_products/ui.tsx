import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Corners, GridBackdrop, HoverWords, Spotlight, Tag } from "@/components/fx";

/* ==========================================================================
   Primitives. Every page is built from these.
   ========================================================================== */

/** Fade and rise once, as the element enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </M>
  );
}

/** Eyebrow, heading and optional lead. */
export function Heading({
  eyebrow,
  n,
  title,
  lead,
  center = false,
  as: H = "h2",
}: {
  eyebrow?: string;
  /** Section index shown before the eyebrow, e.g. "01". */
  n?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Tag n={n}>{eyebrow}</Tag>}
      <H className={`${H === "h1" ? "h-display" : "h-section"} ${eyebrow ? "mt-5" : ""} text-balance`}>
        {typeof title === "string" ? <HoverWords text={title} /> : title}
      </H>
      {lead && <p className="lead mt-6 text-pretty">{lead}</p>}
    </Reveal>
  );
}

/** Internal or external link styled as a button. */
export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = variant === "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  arrow?: boolean;
}) {
  const cls = `btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  if (href.startsWith("#"))
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Page header for inner pages: grid, spotlight, headline. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-36 md:pb-24 md:pt-48">
      <GridBackdrop fade="ellipse_at_top" />
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" />
      <div className="wrap relative">
        <Heading eyebrow={eyebrow} title={title} lead={lead} as="h1" />
        {children}
      </div>
    </section>
  );
}

/** Soft brand glow behind a section. Decorative. */
export function Glow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-[32rem] w-[32rem] rounded-full opacity-40 blur-[120px] ${className}`}
      style={{ background: "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 45%, transparent 70%)" }}
    />
  );
}

/** Closing call to action band. */
export function CTA({
  title,
  primary = { label: "Talk to us", href: "/contact" },
  secondary,
}: {
  title: ReactNode;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 text-center sm:px-12 md:py-28">
          <GridBackdrop />
          <Glow className="left-1/2 top-full -translate-x-1/2 -translate-y-1/2" />
          <span aria-hidden="true" className="beam absolute inset-x-0 top-0 h-px" />
          <Corners className="m-4 border-white/30" />
          <h2 className="h-section relative mx-auto max-w-3xl text-balance">
            {typeof title === "string" ? <HoverWords text={title} /> : title}
          </h2>
          <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primary.href} external={primary.external}>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="ghost">
                {secondary.label}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
