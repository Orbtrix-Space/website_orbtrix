import { ArrowUpRight } from "lucide-react";
import { Heading, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { CAREERS_URL, CONTACT } from "@/data/site";

const ROLES = [{ title: "RF Engineer", body: "Lead our terminal work.", where: "Bengaluru" }];

export default function Careers() {
  usePageMeta("Careers", "We are building a constellation from Bengaluru. Open roles at Orbtrix.");

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="We are building a constellation from Bengaluru."
        lead="Hiring an RF engineer to lead terminal work. More roles coming."
      />

      <section className="section pt-0">
        <div className="wrap">
          <Heading eyebrow="Open roles" title="Join us." />
          <ul className="mt-12 flex flex-col gap-4">
            {ROLES.map((r) => (
              <Reveal as="li" key={r.title}>
                <a
                  href={CAREERS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex items-center justify-between gap-6"
                >
                  <div>
                    <h3 className="text-xl">{r.title}</h3>
                    <p className="mt-1">
                      {r.body} {r.where}.
                    </p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-faint transition-colors group-hover:text-accent" aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-10">
              Don't see your role? Write to us at{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-ink underline decoration-white/40 hover:text-accent hover:decoration-accent underline-offset-4">
                {CONTACT.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
