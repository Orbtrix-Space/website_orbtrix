import { Link } from "wouter";
import { Activity, CalendarClock, Database, Satellite, ShieldAlert } from "lucide-react";
import { Button, Glow, Heading, Reveal } from "@/components/ui";
import { HoverWords } from "@/components/fx";
import { usePageMeta } from "@/lib/usePageMeta";
import { EARLY_ACCESS_URL } from "@/data/site";

const FEATURES = [
  { icon: Satellite, title: "Command and control your satellite." },
  { icon: Activity, title: "Watch its state." },
  { icon: Database, title: "Process its data." },
  { icon: CalendarClock, title: "Plan and task missions." },
  { icon: ShieldAlert, title: "AI flags anomalies before they become failures." },
];

export default function Disha() {
  usePageMeta(
    "DISHA",
    "DISHA is the Orbtrix mission management console. Command and control your satellite, watch its state, process its data and plan missions. Available today.",
  );

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 md:pt-44">
        <Glow className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
        <div className="wrap relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <img src="/Images/DISHA_Logo_alpha.png" alt="DISHA" className="mx-auto h-10 w-auto brightness-0 invert transition-[filter] duration-200 hover:brightness-100 hover:invert-0 md:h-12" />
            <h1 className="h-display mt-8 text-balance">
              <HoverWords text="Our mission management console. Available today." />
            </h1>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#early-adopter">Early Adopter Program</Button>
              <Button href="/contact" variant="ghost">
                Talk to us
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mx-auto mt-16 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-[0_40px_120px_-40px_rgba(255,255,255,0.15)]">
              <picture>
                <source srcSet="/Images/DISHA_in_Monitor.webp" type="image/webp" />
                <img
                  src="/Images/DISHA_in_Monitor.png"
                  alt="The DISHA console: spacecraft list, orbit view, subsystem health and a ground contact timeline in one window."
                  width={1536}
                  height={1024}
                  className="h-auto w-full rounded-xl"
                />
              </picture>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading eyebrow="What it does" title="One console for your mission." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="card">
                <f.icon className="h-6 w-6 text-white" aria-hidden="true" />
                <p className="mt-5 text-pretty text-lg text-ink">{f.title}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap grid gap-4 md:grid-cols-2">
          <Reveal className="card">
            <p className="eyebrow">Today</p>
            <p className="mt-4 text-lg text-ink">It works with existing ground stations.</p>
          </Reveal>
          <Reveal delay={0.08} className="card">
            <p className="eyebrow">With Project E</p>
            <p className="mt-4 text-lg text-ink">
              Once{" "}
              <Link href="/project-e" className="underline decoration-white/40 hover:text-accent hover:decoration-accent underline-offset-4">
                Project E
              </Link>{" "}
              is live, it connects through our constellation.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="early-adopter" className="section scroll-mt-16">
        <div className="wrap">
          <Reveal className="relative overflow-hidden rounded-3xl border border-line">
            <img
              src="/Images/earlyadopter.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-left opacity-50"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent" aria-hidden="true" />
            <div className="relative max-w-xl px-6 py-16 sm:px-12 md:py-24">
              <p className="eyebrow">Early Adopter Program</p>
              <h2 className="h-section mt-4">Get your requirement built into DISHA.</h2>
              <p className="lead mt-6 text-pretty">
                Selected operators get their immediate requirement built into DISHA and validate it on their own systems.
              </p>
              <div className="mt-10">
                <Button href={EARLY_ACCESS_URL} external>
                  Apply
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
