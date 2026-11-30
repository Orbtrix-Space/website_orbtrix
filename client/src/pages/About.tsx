import { ArrowLink, Reveal } from "@/components/ui";
import { ParticleMorph } from "@/components/ParticleMorph";
import { usePageMeta } from "@/lib/usePageMeta";

/* Two screens: who we are, with India in particles, then the full stack we bring. */
const STACK = [
  {
    title: "Software",
    body: "DISHA, NETRA and NEXUS run mission operations on the ground.",
    links: [
      { label: "DISHA", href: "/products/disha" },
      { label: "NETRA", href: "/products/netra" },
      { label: "NEXUS", href: "/products/nexus" },
    ],
  },
  {
    title: "Hardware",
    body: "SpaceShield lets edge GPUs run in orbit without harming the host spacecraft.",
    links: [{ label: "SpaceShield", href: "/products/spaceshield" }],
  },
  {
    title: "Space infrastructure",
    body: "Project E, our constellation of compute and connectivity satellites.",
    links: [{ label: "Project E", href: "/project-e" }],
  },
];

export default function About() {
  usePageMeta(
    "About",
    "Orbtrix is a startup incubated at FSID, IISc, building a constellation of compute and connectivity satellites that gives other satellites real-time intelligence.",
  );
  const wide = typeof window === "undefined" || window.innerWidth >= 1024;

  return (
    <>
      <section className="relative overflow-hidden lg:h-[100svh] lg:min-h-[36rem]">
        {/* On a phone the map sits in its own band above the copy, so they never overlap. */}
        <ParticleMorph
          className="pointer-events-none absolute inset-x-0 top-0 h-[46svh] w-full lg:inset-0 lg:h-full"
          shapes={["model"]}
          model={{ src: "/products/india.bin", yaw: 0.12, elev: 0.3, roll: 0, sway: 0.14, focus: wide ? [0.72, 0.52] : [0.5, 0.6], fit: wide ? 0.42 : 0.44 }}
          parallax={0.6}
        />
        <div className="relative pb-16 pt-[48svh] lg:absolute lg:inset-0 lg:flex lg:items-center lg:pb-0 lg:pt-0">
          <div className="wrap">
            <div className="max-w-[32rem]">
              <h1 className="h-display text-balance">Frontier space technology, built in Bharat for the world.</h1>
              <p className="lead mt-6 text-pretty">
                Orbtrix is a startup incubated at FSID, IISc. We are building a constellation of compute and connectivity
                satellites that gives other satellites real-time intelligence.
              </p>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
                <ArrowLink href="/team">Meet the team</ArrowLink>
                <ArrowLink href="/contact">Talk to us</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center py-24 lg:min-h-[80svh] lg:py-0">
        <div className="wrap w-full">
          <Reveal className="max-w-2xl">
            <h2 className="h-section text-balance">The full stack.</h2>
            <p className="lead mt-5 text-pretty">We bring everything it takes: the software, the hardware and the space infrastructure.</p>
          </Reveal>
          <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {STACK.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <h3 className="text-[1.25rem] font-medium text-ink">{s.title}</h3>
                <p className="mt-3 max-w-xs text-pretty text-[0.9375rem] leading-[1.6]">{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {s.links.map((l) => (
                    <ArrowLink key={l.href} href={l.href} className="text-[0.9375rem]">
                      {l.label}
                    </ArrowLink>
                  ))}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
