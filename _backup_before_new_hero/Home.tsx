import { Link } from "wouter";
import { motion } from "motion/react";
import { ArrowRight, Check, Cpu, Orbit, RadioTower, ScanEye, ImageDown, Route, Network } from "lucide-react";
import { Button, CTA, Heading, Reveal } from "@/components/ui";
import { Corners, GridBackdrop, HoverWords, Lamp, Marquee, ScrollLit, Spotlight, Tag, WordsIn } from "@/components/fx";
import { Constellation } from "@/components/Constellation";
import { FlowDiagram } from "@/components/FlowDiagram";
import { usePageMeta } from "@/lib/usePageMeta";
import { MODEL_NAME_START, SITE_DESCRIPTION } from "@/config";
import { BACKERS } from "@/data/site";

/* Every figure on this page comes from the approved fact list. Do not add others. */
const FACTS = [
  { value: "TRL 4", label: "Core technology" },
  { value: "2027", label: "Mission 1 planned" },
  { value: "2028", label: "E-Node 1 planned" },
  { value: "3U to 4U", label: "Smallest satellite the terminal is designed for" },
];

const PILLARS = [
  { icon: Cpu, title: "No onboard AI hardware.", body: "The compute runs on our nodes, not your bus." },
  { icon: Orbit, title: "Decisions in orbit.", body: "Your satellite acts without waiting for a ground pass." },
  { icon: RadioTower, title: "Always reachable.", body: "You see and command your satellite through DISHA at any time." },
];

const CAN_DO = [
  { icon: ScanEye, text: "Detect anomalies and respond before they become failures" },
  { icon: ImageDown, text: "Process images and send down only what matters" },
  { icon: Route, text: "Plan and retask itself as conditions change" },
  { icon: Network, text: "Coordinate with other satellites in a constellation" },
];

const AUDIENCE = ["Satellite operators", "Constellation operators", "VLEO operators", "Defence", "Space stations"];

const STATS = [
  { value: "4+", label: "Letters of intent" },
  { value: "TRL 4", label: "Core technology, with lab tests running on the compute payload and radiation protection" },
  { value: "2027", label: "Mission 1 planned" },
  { value: "2028", label: "E-Node 1 planned" },
];

const ease = [0.23, 1, 0.32, 1] as const;

export default function Home() {
  usePageMeta("", SITE_DESCRIPTION);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-line">
        <GridBackdrop fade="ellipse_at_70%_40%" />
        <Spotlight className="-top-40 left-0 md:-top-24 md:left-40" />

        {/* Positioning lives on the outer div; motion's transform would override it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-45%] top-[42%] w-[150%] max-w-none -translate-y-1/2 opacity-40 sm:right-[-15%] sm:w-[90%] lg:right-[-4%] lg:top-[45%] lg:w-[52%] lg:opacity-100"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease }}
          >
            <Constellation className="h-auto w-full" />
          </motion.div>
        </div>

        <div className="wrap relative flex flex-1 flex-col justify-center pb-10 pt-32">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <Tag n="ORBTRIX">Connected intelligence for space</Tag>
          </motion.div>

          <h1 className="h-display mt-6 max-w-3xl text-balance lg:text-[5.25rem] lg:leading-[1.02]">
            <WordsIn text="Satellites can see. They still can't decide." delay={0.15} />
          </h1>

          <motion.p
            className="lead mt-8 max-w-xl text-pretty"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease }}
          >
            Orbtrix is building connected intelligence. Our AI runs on a constellation of relay and compute satellites.
            Any satellite that connects can call our models and act on its own decisions in orbit.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
          >
            <Button href="#how-it-works">See how it works</Button>
            <Button href="/contact" variant="ghost">
              Talk to us
            </Button>
          </motion.div>
        </div>

        {/* Facts strip */}
        <motion.div
          className="relative border-t border-line bg-bg/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f, i) => (
              <div
                key={f.value}
                className={`py-6 pr-4 ${i % 2 ? "border-l border-line pl-4 sm:pl-6" : ""} ${
                  i > 1 ? "border-t border-line lg:border-t-0" : ""
                } ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
              >
                <dt className="label-mono">{f.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ================= 01 THE PROBLEM ================= */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <Tag n="01">The problem</Tag>
          </Reveal>
          <ScrollLit
            className="mt-8 max-w-5xl text-balance text-3xl font-medium leading-[1.25] tracking-tight sm:text-4xl lg:text-5xl"
            text="Today a satellite collects data, then waits. It waits for a ground pass. It waits for a person to look. It waits for a command to come back. By then, the moment may be gone."
          />
          <div className="mt-16 grid gap-8 border-t border-line pt-10 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="text-pretty text-lg">
                Building intelligence onboard is not easy. It needs power, thermal margin, protected compute and trained
                models. Most satellites have none of these to spare.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty text-xl font-medium text-ink">
                So satellites stay dependent on the ground for every decision.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= THE SHIFT ================= */}
      <section className="border-y border-line">
        <Lamp>
          <div className="wrap pb-24 text-center md:pb-32">
            <Tag n="02">The shift</Tag>
            <h2 className="mx-auto mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              <HoverWords text="The missing piece is not another link. It is intelligence." />
            </h2>
            <p className="lead mx-auto mt-8 max-w-2xl text-pretty">
              Connectivity moves data. Intelligence decides what to do with it. We are building both, with intelligence at
              the center.
            </p>
          </div>
        </Lamp>
      </section>

      {/* ================= 03 WHAT WE ARE BUILDING (bento) ================= */}
      <section className="section">
        <div className="wrap">
          <Heading n="03" eyebrow="What we are building" title="Connected intelligence for space." />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            <Reveal className="card flex flex-col justify-between gap-8 lg:col-span-2 lg:row-span-2">
              <div>
                <Tag>Project E</Tag>
                <p className="mt-5 max-w-xl text-pretty text-xl leading-relaxed text-ink">
                  {MODEL_NAME_START}, our AI model for space missions, runs on Project E, a constellation of relay and
                  compute satellites. Your satellite reaches it through a small terminal. It sends what it sees and gets
                  back a decision.
                </p>
              </div>
              <div className="relative -mx-4 -mb-6">
                <Constellation className="mx-auto h-auto w-full max-w-lg" />
              </div>
              <Link href="/project-e" className="inline-flex items-center gap-2 text-sm text-ink hover:text-accent">
                Explore Project E <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={0.08 * (i + 1)} className={`card ${i === 2 ? "lg:col-span-3 lg:flex lg:items-center lg:gap-8" : ""}`}>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-raised">
                  <p.icon className="h-5 w-5 text-white" aria-hidden="true" />
                </span>
                <div className={i === 2 ? "mt-6 lg:mt-0" : "mt-6"}>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-2 text-pretty">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 04 HOW IT WORKS ================= */}
      <section id="how-it-works" className="section scroll-mt-16 border-y border-line bg-surface/30">
        <div className="wrap">
          <Heading n="04" eyebrow="How it works" title="Connect. Ask. Act." />
          <div className="relative mt-14">
            <FlowDiagram />
          </div>
        </div>
      </section>

      {/* ================= 05 CAPABILITIES ================= */}
      <section className="section">
        <div className="wrap">
          <Heading n="05" eyebrow="Capabilities" title="What your satellite can do" />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2">
            {CAN_DO.map((c, i) => (
              <Reveal as="li" key={c.text} delay={i * 0.06} className="card">
                <div className="flex items-center justify-between">
                  <c.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  <span className="label-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-10 text-pretty text-xl leading-snug text-ink">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= 06 WHO IT IS FOR ================= */}
      <section className="section pt-0">
        <div className="wrap">
          <Heading n="06" eyebrow="Who it is for" title="Built for the people who fly missions." />
        </div>
        <Reveal className="mt-12">
          <Marquee items={AUDIENCE} />
        </Reveal>
      </section>

      {/* ================= 07 WHERE WE ARE ================= */}
      <section className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Heading n="07" eyebrow="Where we are" title="Progress so far." />
            <Reveal>
              <ul className="flex flex-wrap gap-3">
                {["DISHA console released", "Design partners on board"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink">
                    <Check className="h-4 w-4 text-white" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.value} delay={i * 0.06} className="card relative">
                <Corners className="m-3 border-white/40" />
                <dd className="hw text-5xl font-semibold tracking-tight text-white">{s.value}</dd>
                <dt className="mt-4 text-pretty text-sm">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.2}>
            <Link href="/roadmap" className="mt-10 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
              See the roadmap <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= BACKED BY ================= */}
      <section className="border-y border-line">
        <div className="wrap py-12">
          <Tag className="text-center">Backed by</Tag>
          <ul className="mt-8 grid grid-cols-1 items-end gap-10 sm:grid-cols-3">
            {BACKERS.map((b) => (
              <li key={b.name} className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-14 items-center">
                  {b.logo ? (
                    <img src={b.logo} alt="" aria-hidden="true" className="max-h-14 w-auto opacity-70 brightness-0 invert" loading="lazy" />
                  ) : (
                    <span className="text-2xl font-semibold text-ink/70">aws</span>
                  )}
                </span>
                <span className="text-sm text-muted">{b.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={
"Intelligence for every satellite. Connected."
        }
        secondary={{ label: "Explore Project E", href: "/project-e" }}
      />
    </>
  );
}
