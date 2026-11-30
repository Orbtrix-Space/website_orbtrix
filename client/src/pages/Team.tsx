import { CAREERS_URL } from "@/data/site";
import { useEffect, useState } from "react";
import { ArrowUpRight, Linkedin, X } from "lucide-react";
import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { GROUPS, PEOPLE, type Person } from "@/data/team";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

const GROUP_LABEL: Record<Person["label"], string> = { FOUNDER: "Founder", ENGINEERING: "Founding team", ADVISOR: "Advisor" };

function Photo({ person, className = "" }: { person: Person; className?: string }) {
  return person.photo ? (
    <img src={person.photo} alt={person.name} loading="lazy" className={`h-full w-full object-cover object-top ${className}`} />
  ) : (
    <span className="flex h-full items-center justify-center text-3xl font-semibold text-faint">{initials(person.name)}</span>
  );
}

/** A card on the grid. Clicking it opens the profile. */
function PersonCard({ person, onOpen }: { person: Person; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="neon-card group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line text-left transition"
    >
      <div className="aspect-square w-full overflow-hidden bg-raised">
        <Photo person={person} className="grayscale transition duration-300 group-hover:scale-[1.02] group-hover:grayscale-0" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="label-mono text-faint">{GROUP_LABEL[person.label]}</span>
        <h3 className="mt-3 text-[1.0625rem] font-medium text-ink">{person.name}</h3>
        <p className="mt-1 text-sm">{person.role}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-ink opacity-70 transition group-hover:opacity-100">
          View profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

/** The profile: photo, role, bio, expertise and LinkedIn, over the page. Esc or the backdrop closes it. */
function Profile({ person, onClose }: { person: Person; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/70 p-4 backdrop-blur-md" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={person.name}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-line-strong bg-bg p-6 md:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition hover:opacity-60"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12">
          <div>
            <div className="aspect-square overflow-hidden rounded-xl bg-raised">
              <Photo person={person} />
            </div>
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink transition hover:opacity-60"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
            )}
          </div>
          <div className="pr-0 md:pr-6">
            <span className="label-mono text-faint">{GROUP_LABEL[person.label]}</span>
            <h2 className="mt-3 text-[1.75rem] font-medium leading-tight text-ink md:text-[2.25rem]">{person.name}</h2>
            <p className="mt-2 text-[1.0625rem] text-ink">{person.role}</p>
            <p className="mt-6 text-pretty text-[1.0625rem] leading-[1.7]">{person.bio}</p>
            {person.expertise.length > 0 && (
              <>
                <p className="label-mono mt-8 text-faint">Expertise</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {person.expertise.map((x) => (
                    <li key={x} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-ink">
                      {x}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  usePageMeta("Team", "The people building Orbtrix, our advisors, and who backs us.");
  const [open, setOpen] = useState<Person | null>(null);

  return (
    <>
      <PageHero eyebrow="Team" title="The people building Orbtrix." lead="A small team in Bengaluru working on AI, space systems and mission planning." />

      <section className="section pt-0">
        <div className="wrap flex flex-col gap-20">
          {GROUPS.map((g) => {
            const people = PEOPLE.filter((p) => p.label === g.label);
            if (!people.length) return null;
            return (
              <div key={g.label}>
                <Reveal>
                  <h2 className="h-section">{g.title}</h2>
                </Reveal>
                <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {people.map((p, i) => (
                    <Reveal as="li" key={p.name} delay={(i % 4) * 0.06}>
                      <PersonCard person={p} onOpen={() => setOpen(p)} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CTA
        title="We are building a constellation. Come build it with us."
        primary={{ label: "See open roles", href: CAREERS_URL, external: true }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />

      {open && <Profile person={open} onClose={() => setOpen(null)} />}
    </>
  );
}
