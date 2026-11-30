import { ArrowUpRight } from "lucide-react";
import { PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { CAREERS_URL, CONTACT } from "@/data/site";

const ROLES = [{ title: "RF Engineer", body: "Lead our terminal work.", where: "Bengaluru" }];

const AREAS = [
  ["AI and machine learning", "Models for anomaly detection, image processing and mission decisions."],
  ["Space systems", "Edge compute hardware, radiation protection and thermal design."],
  ["Mission software", "DISHA: monitoring, commanding, flight dynamics and tasking."],
  ["RF and communications", "The terminal and links that connect satellites to Project E."],
];

export default function Careers() {
  usePageMeta("Careers", "We are building a constellation from Bengaluru. Open roles at Orbtrix.");

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="We are building a constellation from Bengaluru."
        lead="A small team working across AI, space systems and mission software. We are hiring an RF engineer, with more roles to come."
      />

      <section className="pb-24 md:pb-32">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <div className="col-span-12">
            <ul className="border-b border-line">
              {ROLES.map((r) => (
                <li key={r.title}>
                  <a
                    href={CAREERS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline"
                  >
                    <span className="text-[1.25rem] font-medium text-ink transition group-hover:opacity-60">{r.title}</span>
                    <span className="text-sm text-muted">
                      {r.body} {r.where}.
                    </span>
                    <ArrowUpRight className="hidden h-4 w-4 text-faint transition group-hover:opacity-60 sm:block" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm">
              Don't see your role? Write to us at{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-ink underline decoration-white/40 underline-offset-4 hover:opacity-60 hover:decoration-white">
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <ul className="col-span-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {AREAS.map(([t, b], i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 0.06} className="border-t border-line pt-5">
                <h3 className="text-[1.0625rem]">{t}</h3>
                <p className="mt-2 text-pretty text-sm leading-[1.65]">{b}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
