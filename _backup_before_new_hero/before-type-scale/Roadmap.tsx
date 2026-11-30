import { CTA, PageHero, Reveal } from "@/components/ui";
import { TracingBeam } from "@/components/fx";
import { usePageMeta } from "@/lib/usePageMeta";

const ROADMAP = [
  { when: "Now", items: ["DISHA console released.", "Lab testing of compute payload and radiation protection."] },
  { when: "2027", items: ["DISHA production release.", "Mission 1."] },
  { when: "2028", items: ["E-Node 1.", "Customer terminal ready."] },
  { when: "2030 to 2031", items: ["Gen 1 constellation, deployed in phases."] },
  { when: "2033", items: ["Gen 2."] },
];

export default function Roadmap() {
  usePageMeta("Roadmap", "Where Orbtrix is today and what comes next, from DISHA to the Project E constellation.");

  return (
    <>
      <PageHero eyebrow="Roadmap" title="Where we are, and what comes next." />

      <section className="section pt-0">
        <div className="wrap">
          <TracingBeam>
            <ol>
              {ROADMAP.map((r, i) => (
                <Reveal as="li" key={r.when} delay={i * 0.06} className="relative pb-16 last:pb-0">
                  <span
                    className={`absolute -left-[2.125rem] top-1 h-3 w-3 rounded-full sm:-left-[2.875rem] ${
                      i === 0 ? "bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]" : "border border-line-strong bg-bg"
                    }`}
                    aria-hidden="true"
                  />
                  <p className={`label-mono ${i === 0 ? "text-white" : ""}`}>{r.when}</p>
                  <div className="card mt-4">
                    <ul className="flex flex-col gap-2">
                      {r.items.map((item) => (
                        <li key={item} className="text-pretty text-xl text-ink sm:text-2xl">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ol>
          </TracingBeam>
        </div>
      </section>

      <CTA title="Build the next step with us." secondary={{ label: "Mission 1", href: "/mission-1" }} />
    </>
  );
}
