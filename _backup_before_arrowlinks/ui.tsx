import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HoverWords, Tag } from "@/components/fx";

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

/** Page header for inner pages: the label in the first three columns, the headline after. Plain ground. */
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
    <section className="pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-6">
        <Reveal className="col-span-12 lg:col-span-3">
          <p className="label-mono">{eyebrow}</p>
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-9" delay={0.05}>
          <h1 className="h-display max-w-3xl text-balance">{title}</h1>
          {lead && <p className="lead mt-6 max-w-2xl text-pretty">{lead}</p>}
          {children}
        </Reveal>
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

/** A link set as bold text with an up-right arrow: no button shape. Used where a page ends. */
export function ArrowLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = "group inline-flex items-center gap-2 text-[1.0625rem] font-bold text-ink transition hover:opacity-60";
  const inner = (
    <>
      {children}
      <ArrowUpRight
        className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Closing call to action: one line and a text link, centred, on the plain ground. */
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
    <section className="border-t border-line">
      <Reveal className="wrap flex flex-col items-center py-24 text-center md:py-32">
        <h2 className="h-section max-w-2xl text-balance">{title}</h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10">
          <ArrowLink href={primary.href} external={primary.external}>
            {primary.label}
          </ArrowLink>
          {secondary && <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink>}
        </div>
      </Reveal>
    </section>
  );
}
