import { useRef } from "react";
import { Link, Redirect } from "wouter";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ChevronDown, Download } from "lucide-react";
import { ArrowLink, Button, CTA, Reveal } from "@/components/ui";
import { ParticleMorph } from "@/components/ParticleMorph";
import { usePageMeta } from "@/lib/usePageMeta";
import { productBySlug, productHref, type Product as P } from "@/data/products";
import NotFound from "@/pages/not-found";


/* ================= The scroll scene =================
   One pinned screen. The product's particle form assembles beside its name. As the page
   scrolls, the form becomes the second one and the copy changes to match. */
function ProductScene({ product }: { product: P }) {
  const scene = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);
  const hint = useTransform(progress, [0, 0.04], [1, 0]);
  const introOpacity = useTransform(progress, [0.16, 0.3], [1, 0]);
  const introY = useTransform(progress, [0.16, 0.3], [0, -16]);
  // The first screen's links only take clicks while it is showing.
  const introClicks = useTransform(introOpacity, (v) => (v > 0.5 ? "auto" : "none"));
  const storyOpacity = useTransform(progress, [0.6, 0.74], [0, 1]);
  const storyY = useTransform(progress, [0.6, 0.74], [16, 0]);
  const [a, b] = product.forms;
  const model = (f: typeof a) => ({
    src: f.src,
    yaw: f.pose.yaw,
    elev: f.pose.elev,
    roll: f.pose.roll ?? 0,
    sway: f.pose.sway ?? 0.2,
    // Right of the copy on a wide screen, above it on a tall one.
    focus: [
      [0.7, 0.5],
      [0.5, 0.3],
    ] as [[number, number], [number, number]],
    fit: f.pose.fit ?? ([0.44, 0.38] as [number, number]),
  });

  return (
    <section ref={scene} className="relative h-[250svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* With modules, the second screen is a row of cards. They come before the canvas so the
            particles are drawn on top: the first form splits and draws a shape in each card. */}
        {product.modules && (
          <motion.div style={{ opacity: storyOpacity }} className="absolute inset-0 flex flex-col justify-center pt-16 md:pt-[5.5rem]">
            <div className="wrap">
              <h2 className="h-section">{product.story.title}</h2>
              <p className="mt-2 max-w-[60rem] text-pretty text-[0.875rem] leading-[1.5] text-muted md:text-[1rem] lg:mt-3 lg:text-[1.0625rem] lg:leading-[1.6]">
                {product.story.body}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-4">
                {product.modules.map((m) => (
                  <li
                    key={m.slot}
                    className="flex h-[min(22rem,calc((100svh_-_14rem)_/_2))] min-w-0 flex-col rounded-xl border border-line bg-raised p-3 md:p-4 lg:h-[min(26rem,calc(100svh_-_16.5rem))] lg:p-5"
                  >
                    <h3 className="text-[0.875rem] leading-[1.3] text-ink md:text-[1rem] lg:text-[1.125rem]">{m.title}</h3>
                    <p className="mt-1.5 min-h-[4.4em] text-pretty text-[0.75rem] leading-[1.45] text-muted md:min-h-[4.5em] md:text-[0.875rem] md:leading-[1.5] lg:mt-2">
                      {m.body}
                    </p>
                    <div data-particle-slot={m.slot} aria-hidden="true" className="mt-2 min-h-0 flex-1" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}

        <ParticleMorph
          className="pointer-events-none absolute inset-0 h-full w-full"
          shapes={product.modules ? ["model", "apps"] : ["model", "model"]}
          model={product.modules ? [model(a)] : [model(a), model(b)]}
          apps={product.modules?.map((m) => m.slot)}
          scrub={scene}
          scrubRange={[0.3, 0.66]}
          onProgress={(v) => progress.set(v)}
          parallax={0.6}
        />

        <motion.div
          style={{ opacity: introOpacity, y: introY, pointerEvents: introClicks }}
          className="absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
        >
          <div className="wrap">
            <div className="max-w-[29rem]">
              <h1 className="h-display">{product.name}</h1>
              <p className="mt-4 text-pretty text-[1.125rem] leading-snug text-ink md:text-[1.3125rem]">{product.tagline}</p>
              <p className="lead mt-4 text-pretty">{product.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Button href={`/contact?message=${encodeURIComponent(`I would like to know more about ${product.name}.`)}`}>
                  Talk to us
                </Button>
                {product.app ? (
                  <ArrowLink href={product.app} external>
                    Use the software
                  </ArrowLink>
                ) : (
                  <span className="text-[1.0625rem] font-bold text-ink">{product.status}</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {!product.modules && (
        <motion.div
          style={{ opacity: storyOpacity, y: storyY }}
          className="pointer-events-none absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
        >
          <div className="wrap">
            <div className="max-w-[27rem]">
              <h2 className="h-section text-balance">{product.story.title}</h2>
              <p className="lead mt-5 text-pretty">{product.story.body}</p>
              {product.story.points && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {product.story.points.map((p) => (
                    <li key={p} className="rounded-full border border-line-strong px-3 py-1.5 text-xs text-ink">
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
        )}

        <motion.div
          aria-hidden="true"
          style={{ opacity: hint }}
          className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center text-muted lg:flex"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </div>
    </section>
  );
}

/** A section on the 12-column grid. The label is not shown; it names the section for screen readers. */
function Band({ id, label, children, className = "" }: { id?: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`section scroll-mt-16 ${className}`}>
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
        <div className="col-span-12">{children}</div>
      </div>
    </section>
  );
}

/** A centred "Download the datasheet" link: the PDF when there is one, otherwise a request through Contact. */
function Datasheet({ product }: { product: P }) {
  const cls = "group inline-flex items-center gap-2 text-[1.0625rem] font-bold text-ink transition hover:opacity-60";
  const body = (
    <>
      Download the datasheet
      <Download className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
    </>
  );
  if (product.datasheet)
    return (
      <a href={product.datasheet} download className={cls}>
        {body}
      </a>
    );
  return (
    <Link href={`/contact?message=${encodeURIComponent(`Please send me the ${product.name} datasheet.`)}`} className={cls}>
      {body}
    </Link>
  );
}

/* ================= A one-screen product (upcoming, or single) =================
   One screen: the name, a glimpse of what it will do, and the particle form beside it. No scroll
   scene and no further sections: the footer follows. */
function UpcomingProduct({ product }: { product: P }) {
  const f = product.forms[0];
  const wide = typeof window === "undefined" || window.innerWidth >= 1024;
  return (
    <section className="relative overflow-hidden lg:h-[100svh] lg:min-h-[36rem]">
      {/* On a phone the form sits in its own band above the copy, so they never overlap. */}
      <ParticleMorph
        className="pointer-events-none absolute inset-x-0 top-0 h-[44svh] w-full lg:inset-0 lg:h-full"
        shapes={["model"]}
        model={{
          src: f.src,
          yaw: f.pose.yaw,
          elev: f.pose.elev,
          roll: f.pose.roll ?? 0,
          sway: f.pose.sway ?? 0.2,
          focus: wide ? [0.72, 0.5] : [0.5, 0.58],
          fit: wide ? (f.pose.fit?.[0] ?? 0.42) : 0.46,
        }}
        parallax={0.6}
      />
      <div className="relative pb-16 pt-[46svh] lg:absolute lg:inset-0 lg:flex lg:items-center lg:pb-0 lg:pt-0">
        <div className="wrap">
          <div className="max-w-[29rem]">
            <h1 className="h-display">{product.name}</h1>
            <p className="mt-4 text-pretty text-[1.125rem] leading-snug text-ink md:text-[1.3125rem]">{product.tagline}</p>
            <p className="lead mt-5 text-pretty">{product.teaser ?? product.summary}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              {product.upcoming ? (
                <Button href={`/contact?message=${encodeURIComponent(`I would like to co-build ${product.name} with you.`)}`}>
                  Co-build with us
                </Button>
              ) : (
                <Button href={`/contact?message=${encodeURIComponent(`I would like to know more about ${product.name}.`)}`}>
                  Talk to us
                </Button>
              )}
              <span className="text-[1.0625rem] font-bold text-ink">{product.release ?? product.status}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Product({ params }: { params: { slug: string } }) {
  const product = productBySlug(params.slug);
  usePageMeta(product ? product.name : "Products", product ? `${product.name}: ${product.line} ${product.summary}` : "Orbtrix products.");
  if (!product) return <NotFound />;
  // An old address opens the product under its current one.
  if (product.slug !== params.slug) return <Redirect to={productHref(product.slug)} replace />;
  if (product.upcoming || product.single) return <UpcomingProduct key={product.slug} product={product} />;

  return (
    <>
      {/* Keyed by product, so moving between products starts a fresh particle field. */}
      <ProductScene key={product.slug} product={product} />

      {/* These products tell their story in the scroll scene, so they have no capability cards. */}
      {!["disha", "netra", "nexus", "spaceshield", "neeli-vision"].includes(product.slug) && (
        <Band id="capabilities" label="What it does">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {product.capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="border-t border-line pt-5">
                <h3 className="text-[1.0625rem] leading-snug">{c.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-[1.65]">{c.body}</p>
              </Reveal>
            ))}
          </ul>
        </Band>
      )}


      <CTA
        title={`Interested in ${product.name}?`}
        {...(product.category === "Space Hardware" ? { extra: <Datasheet product={product} /> } : {})}
      />
    </>
  );
}
