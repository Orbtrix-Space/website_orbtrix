import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/* ==========================================================================
   Dark and light. The site is dark by default. The choice is kept in this
   browser, and index.html applies it before the first paint, so the page
   never flashes the wrong theme.
   ========================================================================== */

const KEY = "orbtrix-theme";

function apply(light: boolean) {
  document.documentElement.classList.toggle("light", light);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#ffffff" : "#000000");
  try {
    localStorage.setItem(KEY, light ? "light" : "dark");
  } catch {
    /* storage can be off; the theme still changes for this visit */
  }
}

/** A round button fixed to the bottom right of the screen. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  const label = light ? "Switch to dark" : "Switch to light";
  return (
    <button
      type="button"
      onClick={() => {
        apply(!light);
        setLight(!light);
      }}
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-bg/80 text-ink backdrop-blur-xl transition hover:border-white active:scale-95 md:bottom-6 md:right-6"
    >
      {light ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
