import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";

/* From "Orbtrix Space: Building the autonomy space missions have always needed". */
const STORY = [
  "In 1957, Sputnik 1 reached orbit. Every mission since has been run the same way: from the ground. Teams on Earth read the telemetry, find the faults, plan each pass and send each command. The satellite does what it is told and waits for its next contact.",
  "Autonomy did appear, mostly in deep space, where distance left no choice. In 1999, NASA's Deep Space 1 flew Remote Agent, the first AI system to control a spacecraft. Even then, engineers watched it closely from the ground.",
  "Today, mission operations still decides whether a satellite does its job. Yet it runs on tools that were never designed to work together, and on large teams working around the clock. If one satellite takes this much effort, how do we run hundreds? Rendezvous and servicing missions need decisions in seconds. Lunar networks will operate far from any ground station.",
];

const STEPS = [
  {
    n: "01",
    title: "On the ground",
    body: "DISHA automates ground operations end to end: monitoring, anomaly detection, planning and tasking, in one system.",
    href: "/products/disha",
    link: "DISHA",
  },
  {
    n: "02",
    title: "Onboard",
    body: "Our edge compute hardware and Neeli, our AI model for space missions, let a spacecraft observe, decide and act for itself.",
    href: "/products/neeli",
    link: "Neeli",
  },
  {
    n: "03",
    title: "Connected",
    body: "Project E is a constellation of relay and compute satellites. It connects every satellite to that intelligence, all the time.",
    href: "/project-e",
    link: "Project E",
  },
];

const FACTS: [string, string][] = [
  ["Founded by", "Aswin Sunil and Aaron Steephen"],
  ["Incorporated", "December 2025"],
  ["Based in", "Bengaluru, India"],
  ["Incubated at", "FSID, IISc"],
  ["Programs", "NVIDIA Inception, AWS Activate"],
];

export default function About() {
  usePageMeta("About", "Orbtrix Space is a Bengaluru startup building the autonomy space missions need: on the ground, onboard and connected.");

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Building the autonomy space missions have always needed."
        lead="Orbtrix Space is a Bengaluru-based startup founded by Aswin Sunil and Aaron Steephen, and incubated at FSID, IISc."
      />

      <section className="pb-24 md:pb-32">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-3">
            <p className="label-mono">Our story</p>
          </Reveal>
          <div className="col-span-12 max-w-2xl lg:col-span-9">
            {STORY.map((p, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <p className={`text-pretty text-[1.0625rem] leading-[1.7] ${i ? "mt-6" : ""}`}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.12}>
              <p className="mt-12 border-l border-white pl-6 text-[1.375rem] font-medium leading-snug tracking-[-0.01em] text-ink md:text-[1.625rem]">
                Orbtrix exists to bring the full autonomy these missions need.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-3">
            <p className="label-mono">How we get there</p>
          </Reveal>
          <div className="col-span-12 lg:col-span-9">
            <Reveal>
              <h2 className="h-section max-w-2xl text-balance">Ground and orbit, one stack.</h2>
            </Reveal>
            <ol className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.06} className="border-t border-line pt-5">
                  <span className="label-mono text-faint">{s.n}</span>
                  <h3 className="mt-4 text-[1.0625rem]">{s.title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-[1.65]">{s.body}</p>
                  <Link href={s.href} className="mt-4 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-accent">
                    {s.link} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-3">
            <p className="label-mono">The company</p>
          </Reveal>
          <div className="col-span-12 grid gap-12 lg:col-span-9 lg:grid-cols-[3fr_2fr]">
            <Reveal>
              <p className="text-pretty text-[1.0625rem] leading-[1.7]">
                Our team has hands-on experience in space missions and the aerospace industry, across mission planning, systems
                engineering and AI. Our advisors have served at ISRO and worked on national programmes including the Mars
                Orbiter Mission and GAGAN. At FSID, IISc, we are guided by mentors who have advised some of India's most
                successful startups.
              </p>
              <Link href="/team" className="mt-6 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-accent">
                Meet the team <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="border-b border-line">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] gap-6 border-t border-line py-4">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="text-sm text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA title="Sputnik started the space age from the ground. We want to help space missions run themselves." secondary={{ label: "Careers", href: "/careers" }} />
    </>
  );
}
