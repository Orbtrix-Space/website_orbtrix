import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, Reveal } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { NEWS_POSTS, formatDate, type NewsPost, type NewsType } from "@/lib/news";

/* The Newsroom: three sections side by side as tabs. The open tab is kept in the address
   (?tab=media), so a section can be linked to directly. */
const TABS: { type: NewsType; label: string; empty: string }[] = [
  { type: "blog", label: "Blogs", empty: "No posts yet." },
  { type: "media", label: "Media", empty: "No media coverage listed yet." },
  { type: "whitepaper", label: "Whitepapers", empty: "Our first whitepaper is on the way." },
];

function readTab(): NewsType {
  if (typeof window === "undefined") return "blog";
  const t = new URLSearchParams(window.location.search).get("tab");
  return TABS.some((x) => x.type === t) ? (t as NewsType) : "blog";
}

function Card({ post }: { post: NewsPost }) {
  const external = post.type !== "blog" && !!post.url;
  const action = post.type === "whitepaper" ? "Download" : "Read";
  const label = post.source ?? (post.type === "blog" ? "Orbtrix" : post.type === "whitepaper" ? "Whitepaper" : "");
  const body = (
    <>
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-xl bg-raised">
        {post.image && <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />}
        {label && <span className="label-mono absolute bottom-4 left-5 text-faint">{label}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.tag && <span className="self-start rounded-full border border-line-strong px-3 py-1 text-xs text-ink">{post.tag}</span>}
        <h2 className={`${post.tag ? "mt-4" : ""} text-balance text-[1.1875rem] font-medium leading-snug text-ink`}>{post.title}</h2>
        <p className="mt-3 text-pretty text-sm leading-[1.6]">{post.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-7 text-sm">
          <time dateTime={post.date} className="text-faint">
            {formatDate(post.date)}
          </time>
          <span className="inline-flex items-center gap-1.5 font-bold text-ink">
            {action}
            {external ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </span>
        </div>
      </div>
    </>
  );
  const cls = "neon-card group flex h-full flex-col rounded-xl border border-line transition";
  return external ? (
    <a href={post.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={`/news/${post.slug}`} className={cls}>
      {body}
    </Link>
  );
}

export default function News() {
  usePageMeta("Newsroom", "Blogs, media coverage and whitepapers from Orbtrix.");
  const [tab, setTab] = useState<NewsType>(readTab);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (tab === "blog") url.searchParams.delete("tab");
    else url.searchParams.set("tab", tab);
    window.history.replaceState(null, "", url.pathname + url.search);
  }, [tab]);

  const posts = NEWS_POSTS.filter((p) => p.type === tab);
  const current = TABS.find((t) => t.type === tab)!;

  return (
    <>
      <PageHero eyebrow="Newsroom" title="Newsroom." lead="Blogs from the team, coverage in the media, and our whitepapers." />
      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <div role="tablist" aria-label="Newsroom sections" className="flex flex-wrap gap-x-8 gap-y-3">
            {TABS.map((t) => {
              const on = t.type === tab;
              const n = NEWS_POSTS.filter((p) => p.type === t.type).length;
              return (
                <button
                  key={t.type}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(t.type)}
                  className={`text-[1.0625rem] font-bold transition ${on ? "text-ink" : "text-faint hover:text-ink"}`}
                >
                  <span className={on ? "underline decoration-1 underline-offset-[8px]" : ""}>{t.label}</span>
                  <span className="ml-2 text-sm font-normal text-faint">{n}</span>
                </button>
              );
            })}
          </div>

          {posts.length ? (
            <ul key={tab} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 0.05}>
                  <Card post={p} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="mt-12 text-[1.0625rem] text-muted">{current.empty}</p>
          )}
        </div>
      </section>
    </>
  );
}
