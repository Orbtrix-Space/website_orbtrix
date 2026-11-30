import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ArrowLink, Reveal } from "@/components/ui";
import { ParticleMorph } from "@/components/ParticleMorph";
import { usePageMeta } from "@/lib/usePageMeta";

/* The technology cards. `slot` names the shape the constellation's particles form inside each
   card: a shield, a phased-array terminal, a chip with a lock, a ground station. */
const TECH = [
  {
    slot: "shield",
    title: "Radiation protection",
    body: "Commercial GPUs run in orbit for five years, never harming the host.",
  },
  {
    slot: "terminal",
    title: "Customer terminal",
    body: "A small Ka-band terminal for any orbit, sized for buses down to 3U.",
  },
  {
    slot: "link",
    title: "Link protocol and data security",
    body: "Our own protocol links each satellite. Not even Orbtrix sees your data.",
  },
  {
    slot: "gateway",
    title: "Dedicated gateways",
    body: "Our own ground gateways bring data down from the constellation.",
  },
] as const;

/* Six questions. Every answer comes from what Orbtrix has stated about Project E. */
const FAQ = [
  {
    q: "What is Project E?",
    a: "A constellation of relay and compute satellites with our AI deployed across it. Satellites connect through a small terminal and get real-time connectivity and decisions in orbit.",
  },
  {
    q: "Who is it for?",
    a: "Satellite operators, constellation operators, VLEO operators, defence and space stations.",
  },
  {
    q: "What does my satellite need?",
    a: "The Orbtrix customer terminal. It is designed to fit any bus, down to about 3U.",
  },
  {
    q: "Can I run my own models?",
    a: "Yes. Call Orbtrix models through our API, or deploy and train your own behind the same API. Compute is paid per use.",
  },
  {
    q: "How is my data kept secure?",
    a: "Project E is designed so that your data stays yours. Not even Orbtrix can see it.",
  },
  {
    q: "When will it be available?",
    a: "Mission 1 flies in 2027 and E-Node 1 in 2028. The first-generation constellation is deployed in phases from 2030.",
  },
];

export default function ProjectE() {
  usePageMeta(
    "Project E",
    "Project E is a constellation of relay and compute satellites with our AI deployed across it. Operators get real-time access to their satellites and decisions in orbit.",
  );
  const scene = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);
  const hint = useTransform(progress, [0, 0.04], [1, 0]);
  const heroOpacity = useTransform(progress, [0.16, 0.3], [1, 0]);
  const heroY = useTransform(progress, [0.16, 0.3], [0, -16]);
  const techOpacity = useTransform(progress, [0.58, 0.76], [0, 1]);
  // The constellation sits beside the copy on a wide screen, above it on a narrow one.
  const wide = typeof window === "undefined" || window.innerWidth >= 1024;

  return (
    <>
      {/* ================= THE SCENE =================
          One pinned screen. The constellation holds beside the headline, then splits into four
          and forms a shape inside each technology card (the elements marked data-particle-slot). */}
      <section ref={scene} className="relative h-[280svh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <motion.div style={{ opacity: techOpacity }} className="absolute inset-0 flex flex-col justify-center pt-16 md:pt-[5.5rem]">
            <div className="wrap">
              <h2 className="h-section">Technology</h2>
              <p className="mt-2 max-w-[60rem] text-pretty text-[0.875rem] leading-[1.5] text-muted md:text-[1rem] lg:mt-3 lg:text-[1.0625rem] lg:leading-[1.6]">
                Our own software and hardware, closely integrated, make this work.
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-4">
                {TECH.map((t) => (
                  <li
                    key={t.slot}
                    className="flex h-[min(22rem,calc((100svh_-_14rem)_/_2))] min-w-0 flex-col rounded-xl border border-line bg-raised p-3 md:p-4 lg:h-[min(26rem,calc(100svh_-_16.5rem))] lg:p-5"
                  >
                    <h3 className="text-[0.875rem] leading-[1.3] text-ink md:text-[1rem] lg:text-[1.125rem]">{t.title}</h3>
                    <p className="mt-1.5 min-h-[5.8em] text-pretty text-[0.75rem] leading-[1.45] text-muted md:min-h-[6em] md:text-[0.875rem] md:leading-[1.5] lg:mt-2 lg:min-h-[7.5em] min-[1160px]:min-h-[6em]">
                      {t.body}
                    </p>
                    <div data-particle-slot={t.slot} aria-hidden="true" className="mt-2 min-h-0 flex-1" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <ParticleMorph
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapes={["star", "apps"]}
            // The constellation alone, with only the links between its own satellites.
            starCustomers={false}
            apps={TECH.map((t) => t.slot)}
            scrub={scene}
            scrubRange={[0.4, 0.76]}
            onProgress={(v) => progress.set(v)}
            focus={wide ? [0.72, 0.5] : [0.5, 0.27]}
            fit={[0.36, 0.38]}
          />

          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="pointer-events-none absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
          >
            <div className="wrap">
              <div className="max-w-[30rem]">
                <h1 className="h-display text-balance">A constellation that thinks.</h1>
                <p className="lead mt-6 text-pretty">
                  Project E is a constellation of relay and compute satellites with our AI deployed across it. Operators get
                  real-time access to their satellites and decisions in orbit.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: hint }}
            className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center text-muted"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </div>
      </section>

      {/* ================= QUESTIONS ================= */}
      <section className="section">
        <div className="wrap">
          <Reveal className="text-center">
            <h2 className="h-section">FAQs</h2>
          </Reveal>
          <dl className="mx-auto mt-14 grid max-w-6xl gap-x-20 gap-y-12 md:grid-cols-2 md:gap-y-14">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 0.06}>
                <dt className="text-[1.125rem] leading-snug text-ink md:text-[1.25rem]">{f.q}</dt>
                <dd className="mt-3 text-pretty text-[0.9375rem] leading-[1.65] text-muted">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
            <p className="text-[0.9375rem]">Have more questions? Talk to us.</p>
            <ArrowLink href="/contact">Contact</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
