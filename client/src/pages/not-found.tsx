import { Button, PageHero } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found");
  return (
    <PageHero eyebrow="404" title="This page is out of orbit." lead="The page you are looking for does not exist or has moved.">
      <div className="mt-10 flex flex-col gap-x-8 gap-y-3 sm:flex-row">
        <Button href="/">Back home</Button>
        <Button href="/contact" variant="ghost">
          Talk to us
        </Button>
      </div>
    </PageHero>
  );
}
