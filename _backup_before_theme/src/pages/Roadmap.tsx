import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";

const ROADMAP = [
  { when: "Now", items: ["DISHA beta released, with a new version every month.", "Lab testing of the compute payload and radiation protection."] },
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

      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <ol className="border-b border-line">
            {ROADMAP.map((r, i) => (
              <Reveal as="li" key={r.when} delay={i * 0.05} className="grid grid-cols-12 gap-x-8 gap-y-3 border-t border-line py-8">
                <p className="label-mono col-span-12 flex items-center gap-3 lg:col-span-3">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${i === 0 ? "bg-white shadow-[0_0_0_5px_rgba(255,255,255,0.12)]" : "border border-line-strong"}`}
                  />
                  <span className={i === 0 ? "text-white" : ""}>{r.when}</span>
                </p>
                <ul className="col-span-12 flex flex-col gap-2 lg:col-span-9">
                  {r.items.map((item) => (
                    <li key={item} className="text-pretty text-[1.125rem] text-ink md:text-[1.25rem]">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA title="Build the next step with us." secondary={{ label: "Mission 1", href: "/mission-1" }} />
    </>
  );
}
