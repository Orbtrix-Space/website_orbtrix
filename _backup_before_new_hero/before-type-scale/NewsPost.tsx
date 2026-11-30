import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/lib/usePageMeta";
import { formatDate, getPost, renderMarkdown } from "@/lib/news";
import NotFound from "@/pages/not-found";
import { HoverWords } from "@/components/fx";

export default function NewsPost() {
  const { slug = "" } = useParams<{ slug: string }>();
  const post = getPost(slug);
  usePageMeta(post?.title ?? "News", post?.summary);

  if (!post) return <NotFound />;

  return (
    <article className="pb-24 pt-36 md:pt-44">
      <div className="wrap max-w-3xl">
        <Link href="/news" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All news
        </Link>
        <time dateTime={post.date} className="mt-10 block text-sm text-white">
          {formatDate(post.date)}
        </time>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">
          <HoverWords text={post.title} />
        </h1>
        <div
          className="prose prose-invert mt-10 max-w-none prose-headings:font-semibold prose-a:text-white hover:prose-a:text-accent prose-p:text-muted prose-li:text-muted"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
      </div>
    </article>
  );
}
