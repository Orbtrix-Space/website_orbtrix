import { useRef } from "react";
import { Link } from "wouter";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button, CTA, Reveal } from "@/components/ui";
import { ParticleMorph } from "@/components/ParticleMorph";
import { usePageMeta } from "@/lib/usePageMeta";
import { EARLY_ACCESS_URL } from "@/data/site";
import { PRODUCTS, productBySlug, productHref, type Product as P } from "@/data/products";
import NotFound from "@/pages/not-found";

/* The DISHA Early Adopter Program: the eight mission modules, from the program specification. */
const EAP_MODULES = ["SAR", "Optical", "PNT", "ISR", "Docking", "Communications", "Interplanetary", "GEO and higher orbits"];

/* ================= The scroll scene =================
   One pinned screen. The product's particle form assembles beside its name. As the page
   scrolls, the form becomes the second one and the copy changes to match. */
function ProductScene({ product }: { product: P }) {
  const scene = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);
  const hint = useTransform(progress, [0, 0.04], [1, 0]);
  const introOpacity = useTransform(progress, [0.16, 0.3], [1, 0]);
  const introY = useTransform(progress, [0.16, 0.3], [0, -16]);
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
    <section ref={scene} className="relative h-[250svh] border-b border-line">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <ParticleMorph
          className="pointer-events-none absolute inset-0 h-full w-full"
          shapes={["model", "model"]}
          model={[model(a), model(b)]}
          scrub={scene}
          scrubRange={[0.3, 0.66]}
          onProgress={(v) => progress.set(v)}
          parallax={0.6}
        />

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
        >
          <div className="wrap">
            <div className="max-w-[29rem]">
              <p className="label-mono">
                <Link href="/products" className="transition-colors hover:text-white">
                  Products
                </Link>
                <span className="px-2 text-faint">/</span>
                {product.category}
              </p>
              <h1 className="h-display mt-5">{product.name}</h1>
              <p className="mt-4 text-pretty text-[1.125rem] leading-snug text-ink md:text-[1.3125rem]">{product.tagline}</p>
              <p className="lead mt-4 text-pretty">{product.summary}</p>
              <p className="mt-5 flex items-start gap-2.5 text-sm text-muted">
                <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                {product.status}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`/contact?message=${encodeURIComponent(`I would like to know more about ${product.name}.`)}`}>
                  Talk to us
                </Button>
                <Button href="#capabilities" variant="ghost">
                  What it does
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: storyOpacity, y: storyY }}
          className="pointer-events-none absolute inset-0 flex items-end pb-16 lg:items-center lg:pb-0"
        >
          <div className="wrap">
            <div className="max-w-[27rem]">
              <p className="label-mono">{product.name}</p>
              <h2 className="h-section mt-5 text-balance">{product.story.title}</h2>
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

/** A section on the 12-column grid: its label in the first three columns, the content after. */
function Band({ id, label, children, className = "" }: { id?: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`section scroll-mt-16 ${className}`}>
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
        <Reveal className="col-span-12 lg:col-span-3">
          <p className="label-mono">{label}</p>
        </Reveal>
        <div className="col-span-12 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default function Product({ params }: { params: { slug: string } }) {
  const product = productBySlug(params.slug);
  usePageMeta(product ? product.name : "Products", product ? `${product.name}: ${product.line} ${product.summary}` : "Orbtrix products.");
  if (!product) return <NotFound />;
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* Keyed by product, so moving between products starts a fresh particle field. */}
      <ProductScene key={product.slug} product={product} />

      <Band id="capabilities" label="What it does">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {product.capabilities.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="border-t border-line pt-5">
              <span className="label-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[1.0625rem] leading-snug">{c.title}</h3>
              <p className="mt-2 text-pretty text-sm leading-[1.65]">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </Band>

      {product.specs && (
        <Band label="At a glance" className="pt-0 md:pt-0">
          <Reveal>
            <dl className="border-b border-line">
              {product.specs.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="text-sm text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Band>
      )}

      {product.slug === "disha" && (
        <Band id="early-adopter" label="Early Adopter Program" className="border-t border-line">
          <Reveal className="max-w-2xl">
            <h2 className="h-section text-balance">Get your requirement built into DISHA.</h2>
            <p className="lead mt-6 text-pretty">
              Selected operators get their immediate mission management requirement built into DISHA at no development cost,
              with a perpetual license to what is delivered. In return, they validate DISHA modules on their own systems.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-10 text-sm text-muted">Eight mission modules, one or two anchor partners each</p>
            <ul className="mt-4 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4">
              {EAP_MODULES.map((m, i) => (
                <li key={m} className="border-b border-r border-line px-4 py-5">
                  <span className="label-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-sm text-ink">{m}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href={EARLY_ACCESS_URL} external>
                Apply
              </Button>
            </div>
          </Reveal>
        </Band>
      )}

      <Band label="More products" className="border-t border-line">
        <ul className="border-b border-line">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={productHref(p.slug)}
                className="group grid grid-cols-12 items-baseline gap-x-6 border-t border-line py-5 transition-colors"
              >
                <span className="col-span-8 text-[1.0625rem] font-medium text-ink transition-colors group-hover:text-accent sm:col-span-4">
                  {p.name}
                </span>
                <span className="col-span-12 order-last mt-1 text-sm text-muted sm:order-none sm:col-span-5 sm:mt-0">{p.line}</span>
                <span className="label-mono col-span-3 hidden text-faint sm:block">{p.category}</span>
                <ArrowRight
                  className="col-span-4 h-4 w-4 justify-self-end text-faint transition-colors group-hover:text-accent sm:hidden"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <CTA
        title={`Talk to us about ${product.name}.`}
        secondary={{ label: "All products", href: "/products" }}
      />
    </>
  );
}
