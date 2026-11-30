import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { MODEL_NAME_START } from "@/config";

const FACTS: [string, string][] = [
  ["Based in", "Bengaluru, India"],
  ["Incubated at", "FSID, IISc"],
  ["Programs", "NVIDIA Inception, AWS Activate"],
  ["Building", "Project E and DISHA"],
];

export default function About() {
  usePageMeta(
    "About",
    "Orbtrix builds connected intelligence for space: AI on a constellation of relay and compute satellites, so any satellite can make decisions in orbit.",
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="We are building connected intelligence for space."
      />

      <section className="section pt-0">
        <div className="wrap grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-ink">
              Satellites can see. They still can't decide. Today they collect data and wait for the ground. We want every
              satellite to act on its own decisions in orbit.
            </p>
            <p className="mt-6 text-pretty text-lg">
              {MODEL_NAME_START}, our AI model for space missions, runs on Project E, a constellation of relay and compute
              satellites. Any satellite that connects through our terminal can call our models. DISHA, our mission
              management console, keeps the operator in control.
            </p>
            <p className="mt-6 text-pretty text-lg">
              Connectivity moves data. Intelligence decides what to do with it. We are building both, with intelligence at
              the center.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="card divide-y divide-line p-0">
              {FACTS.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 px-6 py-5">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="text-right text-sm font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <CTA title="Intelligence for every satellite. Connected." secondary={{ label: "Meet the team", href: "/team" }} />
    </>
  );
}
