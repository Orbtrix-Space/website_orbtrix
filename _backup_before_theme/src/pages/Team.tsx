import { Linkedin } from "lucide-react";
import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { BACKED_BY, BACKGROUND, GROUPS, PEOPLE, type Person } from "@/data/team";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function PersonCard({ person, compact }: { person: Person; compact?: boolean }) {
  return (
    <div className="card flex h-full flex-col p-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-raised">
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.name}
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale transition-[filter] duration-200 hover:grayscale-0"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-3xl font-semibold text-faint">
            {initials(person.name)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg">{person.name}</h3>
            <p className="mt-1 text-sm text-white">{person.role}</p>
          </div>
          {person.linkedin && (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on LinkedIn`}
              className="text-faint transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </div>
        {!compact && <p className="mt-4 text-pretty text-sm">{person.bio}</p>}
      </div>
    </div>
  );
}

export default function Team() {
  usePageMeta("Team", "The people building Orbtrix, our advisors, and who backs us.");

  return (
    <>
      <PageHero eyebrow="Team" title="The people building Orbtrix." lead="A small team in Bengaluru working on AI, space systems and mission planning." />

      <section className="section pt-0">
        <div className="wrap flex flex-col gap-20">
          {GROUPS.map((g) => {
            const people = PEOPLE.filter((p) => p.label === g.label);
            return (
              <div key={g.label}>
                <Reveal>
                  <h2 className="eyebrow">{g.title}</h2>
                </Reveal>
                <ul
                  className={`mt-8 grid gap-4 sm:grid-cols-2 ${
                    g.label === "ADVISOR" ? "lg:grid-cols-4" : g.label === "FOUNDER" ? "lg:grid-cols-2 lg:max-w-4xl" : "lg:grid-cols-3"
                  }`}
                >
                  {people.map((p, i) => (
                    <Reveal as="li" key={p.name} delay={(i % 4) * 0.06}>
                      <PersonCard person={p} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            );
          })}

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { title: "Backed by", items: BACKED_BY },
              { title: "Where we come from", items: BACKGROUND },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="card">
                <h2 className="eyebrow">{b.title}</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {b.items.map((item) => (
                    <li key={item} className="rounded-full border border-line-strong px-4 py-2 text-sm text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="We are building a constellation. Come build it with us."
        primary={{ label: "See open roles", href: "/careers" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
