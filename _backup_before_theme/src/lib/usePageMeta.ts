import { useEffect } from "react";
import { HOME_TITLE, SITE_TITLE } from "@/config";

/**
 * Sets <title> and the meta description for a page, restoring both on unmount.
 * An empty title means the homepage, which carries the full brand title.
 */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title ? `${title} | ${SITE_TITLE}` : HOME_TITLE;

    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const existed = !!tag;
    const prevDesc = tag?.getAttribute("content") ?? null;

    if (description) {
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }

    return () => {
      document.title = prevTitle;
      if (!description || !tag) return;
      if (existed && prevDesc !== null) tag.setAttribute("content", prevDesc);
      else if (!existed) tag.remove();
    };
  }, [title, description]);
}
