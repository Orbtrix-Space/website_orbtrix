import { Button, PageHero } from "@/components/ui";
import { usePageMeta } from "@/lib/usePageMeta";
import { CONTACT } from "@/data/site";

/** Placeholder for the legal and privacy pages until the final text is ready. */
export default function Policy({ kind }: { kind: "legal" | "privacy" }) {
  const title = kind === "legal" ? "Legal notices" : "Privacy policy";
  usePageMeta(title);

  return (
    <PageHero
      eyebrow={title}
      title="This page is being finalised."
      lead={
        <>
          For any {kind} question in the meantime, write to{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-ink underline decoration-white/40 hover:text-accent hover:decoration-accent underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </>
      }
    >
      <div className="mt-10">
        <Button href="/" variant="ghost">
          Back home
        </Button>
      </div>
    </PageHero>
  );
}
