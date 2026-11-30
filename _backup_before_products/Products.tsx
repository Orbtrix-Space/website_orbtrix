import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { CTA, PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { CATEGORIES, productHref, productsIn } from "@/data/products";

export default function Products() {
  usePageMeta("Products", "Orbtrix products: DISHA, NETRA and NEXUS software, the Neeli AI model, the Edge Compute Module and Orb-Edge-1.");

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software, AI and hardware for autonomous missions."
        lead="We start on the ground with mission operations software, and move onboard with AI and the hardware that runs it in orbit."
      />

      {CATEGORIES.map((c, ci) => (
        <section key={c.name} className="pb-16 md:pb-24">
          <div className="wrap grid grid-cols-12 gap-x-8 gap-y-6">
            <Reveal className="col-span-12 lg:col-span-3">
              <p className="label-mono">{String(ci + 1).padStart(2, "0")}&nbsp;&nbsp;{c.name}</p>
              <p className="mt-3 max-w-[16rem] text-sm">{c.line}</p>
            </Reveal>
            <ul className="col-span-12 border-b border-line lg:col-span-9">
              {productsIn(c.name).map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 0.05}>
                  <Link href={productHref(p.slug)} className="group grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline">
                    <span className="text-[1.375rem] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                      {p.name}
                    </span>
                    <span className="text-pretty text-[0.9375rem] text-muted">
                      {p.line} <span className="text-faint">{p.status}</span>
                    </span>
                    <ArrowRight className="hidden h-4 w-4 text-faint transition-colors group-hover:text-accent sm:block" aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CTA title="Not sure where to start? Talk to us." secondary={{ label: "Project E", href: "/project-e" }} />
    </>
  );
}
