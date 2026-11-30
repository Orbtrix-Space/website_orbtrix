import { CTA, Heading, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";

const PROVES = [
  "Our radiation protection keeps a commercial GPU running.",
  "Data moves from our terminal to the ground.",
];

export default function Mission1() {
  usePageMeta("Mission 1", "Our first mission flies an Orbtrix compute payload in orbit. Planned for 2027.");

  return (
    <>
      <PageHero
        eyebrow="Mission 1 · Planned for 2027"
        title="Our compute payload, in orbit."
        lead="Our first mission flies an Orbtrix compute payload in orbit."
      />

      <section className="section pt-0">
        <div className="wrap">
          <Heading eyebrow="What it will prove" title="Two things." />
          <ol className="mt-14 grid gap-4 md:grid-cols-2">
            {PROVES.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.08} className="card">
                <span className="text-4xl font-medium text-white">{i + 1}</span>
                <p className="mt-6 text-pretty text-lg text-ink">{p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA title="Want to fly with us, or follow along?" secondary={{ label: "See the roadmap", href: "https://projecte.orbtrix.space", external: true }} />
    </>
  );
}
