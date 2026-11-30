import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { NEWS_POSTS, formatDate } from "@/lib/news";

export default function News() {
  usePageMeta("News", "Updates from Orbtrix.");

  return (
    <>
      <PageHero eyebrow="News" title="Updates from Orbtrix." />
      <section className="pb-24 md:pb-32">
        <div className="wrap grid grid-cols-12 gap-x-8 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-3">
            <p className="label-mono">All updates</p>
          </Reveal>
          <ul className="col-span-12 border-b border-line lg:col-span-9">
            {NEWS_POSTS.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.04}>
                <Link href={`/news/${p.slug}`} className="group grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline">
                  <time dateTime={p.date} className="label-mono text-faint">
                    {formatDate(p.date)}
                  </time>
                  <div>
                    <h2 className="text-[1.125rem] leading-snug transition-colors group-hover:text-accent">{p.title}</h2>
                    <p className="mt-2 max-w-2xl text-pretty text-sm">{p.summary}</p>
                  </div>
                  <ArrowRight className="hidden h-4 w-4 text-faint transition-colors group-hover:text-accent sm:block" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
