import { ArrowRight, Cpu, Shield, Radio, Network, Lock } from "lucide-react";
import { Link } from "wouter";
import { CTA, Heading, PageHero, Reveal } from "@/components/ui";
import { Constellation } from "@/components/Constellation";
import { usePageMeta } from "@/lib/usePageMeta";

const OFFERINGS = [
  {
    title: "Space Mission Management",
    body: "DISHA with connectivity and AI models.",
    link: { label: "About DISHA", href: "/disha" },
  },
  {
    title: "Orbital Compute",
    body: "Pay per use. Run Orbtrix models, your own, or models published by others.",
  },
  {
    title: "Mission as a Service",
    body: "Dedicated constellations for defence, government and companies.",
  },
];

const TECH = [
  { icon: Cpu, title: "E-Node", body: "GPU compute, Ka-band customer links, and links between nodes." },
  {
    icon: Shield,
    title: "Radiation protection for commercial GPUs",
    body: "Designed for at least a 5-year mission. Sized for worst-case radiation. Never affects the host spacecraft.",
  },
  { icon: Radio, title: "Customer terminal", body: "A small Ka-band terminal. Orbit agnostic." },
  { icon: Network, title: "Link control", body: "Our own protocol." },
  { icon: Lock, title: "Data security", body: "Designed so not even Orbtrix can see customer data." },
];

export default function ProjectE() {
  usePageMeta(
    "Project E",
    "Project E is a constellation of relay and compute satellites with our AI deployed across it. Operators get real-time access to their satellites and decisions in orbit.",
  );

  return (
    <>
      <PageHero
        eyebrow="Project E"
        title="A constellation that thinks."
        lead="Project E is a constellation of relay and compute satellites with our AI deployed across it. Operators get real-time access to their satellites and decisions in orbit."
      >
        <Reveal delay={0.2} className="mx-auto mt-6 max-w-xl lg:absolute lg:-right-10 lg:top-0 lg:mt-0 lg:w-[30rem] lg:opacity-70">
          <Constellation className="h-auto w-full" />
        </Reveal>
      </PageHero>

      <section className="section pt-0">
        <div className="wrap">
          <Heading eyebrow="Offerings" title="Three ways to use it." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {OFFERINGS.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08} className="card flex flex-col">
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg">{o.title}</h3>
                <p className="mt-2 flex-1 text-pretty">{o.body}</p>
                {o.link && (
                  <Link href={o.link.href} className="mt-6 inline-flex items-center gap-2 text-sm text-ink hover:text-accent">
                    {o.link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className="section scroll-mt-16">
        <div className="wrap">
          <Heading eyebrow="Technology" title="What it is made of." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06} className="card">
                <t.icon className="h-6 w-6 text-white" aria-hidden="true" />
                <h3 className="mt-5 text-lg">{t.title}</h3>
                <p className="mt-2 text-pretty">{t.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Intelligence for every satellite. Connected." secondary={{ label: "See the roadmap", href: "/roadmap" }} />
    </>
  );
}
