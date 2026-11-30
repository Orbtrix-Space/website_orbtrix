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
      <section className="section pt-0">
        <div className="wrap">
          <ul className="flex flex-col gap-4">
            {NEWS_POSTS.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.05}>
                <Link href={`/news/${p.slug}`} className="card group grid gap-3 md:grid-cols-[12rem_1fr_auto] md:items-center md:gap-8">
                  <time dateTime={p.date} className="text-sm text-faint">
                    {formatDate(p.date)}
                  </time>
                  <div>
                    <h2 className="text-lg">{p.title}</h2>
                    <p className="mt-2 text-pretty text-sm">{p.summary}</p>
                  </div>
                  <ArrowRight className="hidden h-5 w-5 text-faint transition-colors group-hover:text-accent md:block" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
