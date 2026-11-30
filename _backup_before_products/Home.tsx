import { useRef } from "react";
import { Link } from "wouter";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { CTA, Heading, Reveal } from "@/components/ui";
import { Corners, Tag } from "@/components/fx";
import { ParticleMorph } from "@/components/ParticleMorph";
import { usePageMeta } from "@/lib/usePageMeta";
import { SITE_DESCRIPTION } from "@/config";
import { BACKERS } from "@/data/site";

/* The four application cards. `slot` names the shape the particles form inside the card:
   a satellite, a shield, a space station, a cloud with gears. */
const APPLICATIONS = [
  {
    slot: "satellite",
    title: "Satellite operators",
    body: "Access to AI models, data streaming to the ground, compute and full autonomy.",
  },
  {
    slot: "shield",
    title: "Defence",
    body: "Dedicated nodes for space AI and mission autonomy.",
  },
  {
    slot: "station",
    title: "Space stations",
    body: "Internet and AI assistance for astronauts. Process automation for manufacturing.",
  },
  {
    slot: "market",
    title: "Marketplace",
    body: "Space software and AI companies deploy on our constellation. Satellite operators get easy access to it.",
  },
] as const;

/* Every figure on this page comes from the approved fact list. Do not add others. */
const STATS = [
  { value: "4+", label: "Letters of intent" },
  { value: "TRL 4", label: "Core technology, with lab tests running on the compute payload and radiation protection" },
  { value: "2027", label: "Mission 1 planned" },
  { value: "2028", label: "E-Node 1 planned" },
];

export default function Home() {
  usePageMeta("", SITE_DESCRIPTION);
  const scene = useRef<HTMLElement>(null);
  /* How far the scene has been scrolled, 0 to 1. The particle field reports it, so the copy
     fades in step with the morphs (see scrubRange). */
  const progress = useMotionValue(0);
  const hint = useTransform(progress, [0, 0.03], [1, 0]);
  const copyOpacity = useTransform(progress, [0.42, 0.535, 0.63, 0.69], [0, 1, 1, 0]);
  const copyY = useTransform(progress, [0.42, 0.535], [16, 0]);
  const appsOpacity = useTransform(progress, [0.72, 0.84], [0, 1]);

  return (
    <>
      {/* ================= HERO =================
          A pinned scene on the plain ground. One particle field takes four forms as the page
          scrolls: the constellation, the headline, the E-Node 1 satellite beside the copy, and
          then the applications. For the last one the field splits into four, and each part
          forms a shape inside a card (the elements marked data-particle-slot). The satellite's
          points are sampled from the 3D model and live in /public/e-node-points.bin. */}
      <section ref={scene} className="relative h-[430svh] border-b border-line">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <h1 className="sr-only">Control. Connect. Compute.</h1>

          {/* Applications: the last step. It comes before the canvas so the particles are
              drawn on top of the cards. Two by two on a narrow screen, four across on a wide one. */}
          <motion.div
            style={{ opacity: appsOpacity }}
            className="absolute inset-0 flex flex-col justify-center pt-16 md:pt-[5.5rem]"
          >
            <div className="wrap">
              <h2 className="h-section">Applications</h2>
              <p className="mt-2 max-w-[60rem] text-pretty text-[0.875rem] leading-[1.5] text-muted md:text-[1rem] lg:mt-3 lg:text-[1.0625rem] lg:leading-[1.6]">
                Our hardware and software support greater autonomy for spacecraft, and so drastically improve mission
                quality.
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-4">
                {APPLICATIONS.map((a) => (
                  <li
                    key={a.slot}
                    className="flex h-[min(22rem,calc((100svh_-_14rem)_/_2))] min-w-0 flex-col rounded-xl border border-line bg-raised p-3 md:p-4 lg:h-[min(26rem,calc(100svh_-_16.5rem))] lg:p-5"
                  >
                    <h3 className="text-[0.875rem] leading-[1.3] text-ink md:text-[1rem] lg:text-[1.125rem]">{a.title}</h3>
                    {/* The text keeps room for its longest case, so the four slots line up. */}
                    <p className="mt-1.5 min-h-[5.8em] text-pretty text-[0.75rem] leading-[1.45] text-muted md:min-h-[6em] md:text-[0.875rem] md:leading-[1.5] lg:mt-2 lg:min-h-[7.5em] min-[1160px]:min-h-[6em]">
                      {a.body}
                    </p>
                    <div data-particle-slot={a.slot} aria-hidden="true" className="mt-2 min-h-0 flex-1" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <ParticleMorph
            className="pointer-events-none absolute inset-0 h-full w-full"
            shapes={["star", "words", "model", "apps"]}
            words="Control. Connect. Compute."
            model={{
              src: "/e-node-points.bin",
              // Right of the copy on a wide screen, above it on a tall one.
              focus: [
                [0.71, 0.5],
                [0.5, 0.27],
              ],
              fit: [0.56, 0.46],
            }}
            apps={APPLICATIONS.map((a) => a.slot)}
            scrub={scene}
            // Constellation to headline, headline to satellite, satellite to the four cards.
            scrubRange={[
              [0.035, 0.24],
              [0.335, 0.535],
              [0.655, 0.855],
            ]}
            onProgress={(v) => progress.set(v)}
            fit={[0.41, 0.5]}
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: hint }}
            className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center text-muted"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>

          {/* The copy beside the satellite. A headline on two lines, then one paragraph, in a
              narrow column: mid left on a wide screen, at the foot on a narrow one. It fades
              out before the cards come in. */}
          <motion.div
            style={{ opacity: copyOpacity, y: copyY }}
            className="pointer-events-none absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
          >
            <div className="wrap">
              <div className="max-w-[30rem]">
                <h2 className="h-section">
                  Built in India.
                  <br />
                  For the world.
                </h2>
                <p className="lead mt-6 text-pretty">
                  Satellites face intermittent connectivity. They cannot make their own decisions. That puts mission
                  quality at risk. Orbtrix is building a constellation of connectivity and compute satellites to
                  solve this.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHERE WE ARE ================= */}
      <section className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Heading eyebrow="Where we are" title="Progress so far." />
            <Reveal>
              <ul className="flex flex-wrap gap-3">
                {["DISHA console released", "Design partners on board"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink">
                    <Check className="h-4 w-4 text-white" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.value} delay={i * 0.06} className="card relative">
                <Corners className="m-3 border-white/40" />
                <dd className="hw text-4xl font-medium tracking-tight text-white">{s.value}</dd>
                <dt className="mt-4 text-pretty text-sm">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.2}>
            <Link href="/roadmap" className="mt-10 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
              See the roadmap <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= BACKED BY ================= */}
      <section className="border-y border-line">
        <div className="wrap py-12">
          <Tag className="text-center">Backed by</Tag>
          <ul className="mt-8 grid grid-cols-1 items-end gap-10 sm:grid-cols-3">
            {BACKERS.map((b) => (
              <li key={b.name} className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-14 items-center">
                  {b.logo ? (
                    <img src={b.logo} alt="" aria-hidden="true" className="max-h-14 w-auto opacity-70 brightness-0 invert" loading="lazy" />
                  ) : (
                    <span className="text-2xl font-medium text-ink/70">aws</span>
                  )}
                </span>
                <span className="text-sm text-muted">{b.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={
"Intelligence for every satellite. Connected."
        }
        secondary={{ label: "Explore Project E", href: "/project-e" }}
      />
    </>
  );
}
