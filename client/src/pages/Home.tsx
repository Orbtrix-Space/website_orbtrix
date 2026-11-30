import { useRef } from "react";
import { Link } from "wouter";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CTA } from "@/components/ui";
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
    body: "AI models, live data to the ground, compute and full autonomy.",
  },
  {
    slot: "shield",
    title: "Defence",
    body: "Dedicated nodes for space AI and mission autonomy.",
  },
  {
    slot: "station",
    title: "Space stations",
    body: "AI and internet for astronauts, and automated manufacturing.",
  },
  {
    slot: "market",
    title: "Marketplace",
    body: "Space AI companies deploy here, and operators get easy access.",
  },
] as const;


/* The logos, three times over: one copy of this is wider than any screen. */
const ECOSYSTEM_ROW = [...BACKERS, ...BACKERS, ...BACKERS];

export default function Home() {
  usePageMeta("", SITE_DESCRIPTION);
  const scene = useRef<HTMLElement>(null);
  /* How far the scene has been scrolled, 0 to 1. The particle field reports it, so the copy
     fades in step with the morphs (see scrubRange). */
  const progress = useMotionValue(0);
  const hint = useTransform(progress, [0, 0.03], [1, 0]);
  const copyOpacity = useTransform(progress, [0.42, 0.535, 0.63, 0.69], [0, 1, 1, 0]);
  // The copy's link only takes clicks while the copy is showing.
  const copyClicks = useTransform(copyOpacity, (v) => (v > 0.5 ? "auto" : "none"));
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
      <section ref={scene} className="relative h-[430svh]">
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
              fit: [0.52, 0.46],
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
                <motion.div style={{ pointerEvents: copyClicks }} className="mt-8">
                  <Link
                    href="/project-e"
                    className="group inline-flex items-center gap-2 text-[0.9375rem] font-bold text-ink transition hover:opacity-60"
                  >
                    Explore Project E
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= ECOSYSTEM AND PARTNERS =================
          Logos only, moving in one continuous row. White on the dark theme, their own colours
          on the light one. The row holds the logos several times over so it always fills the
          screen, and two copies of it loop seamlessly. */}
      <section className="py-14 md:py-16">
        <p className="label-mono text-center">Ecosystem and partners</p>
        <div
          className="relative mt-10 overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <ul className="marquee flex w-max items-center">
            {[0, 1].map((half) =>
              ECOSYSTEM_ROW.map((b, i) => {
                const hidden = half === 1 || i >= BACKERS.length;
                return (
                  <li
                    key={`${half}-${i}`}
                    aria-hidden={hidden || undefined}
                    className="flex h-20 w-[12rem] shrink-0 items-center justify-center px-8 md:w-[15rem]"
                  >
                    <img
                      src={b.logo}
                      alt={hidden ? "" : b.name}
                      className={`logo-mono w-auto max-w-[8.5rem] object-contain md:max-w-[9.5rem] ${b.tall ? "max-h-[4.25rem]" : "max-h-9 md:max-h-11"}`}
                      loading="lazy"
                    />
                  </li>
                );
              }),
            )}
          </ul>
        </div>
      </section>

      <CTA title="Intelligence for every satellite. Connected." />
    </>
  );
}
