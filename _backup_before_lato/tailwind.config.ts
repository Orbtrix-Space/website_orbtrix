import type { Config } from "tailwindcss";

/* Orbtrix design tokens. Black and white, with a light theme that swaps them.
   Colours are CSS variables (index.css), so html.light flips the whole site.
   "white" and "black" are remapped too: white is the foreground, black the ground. */
export default {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        raised: "rgb(var(--c-raised) / <alpha-value>)",
        line: "rgb(var(--c-ink) / 0.08)",
        "line-strong": "rgb(var(--c-ink) / 0.16)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        faint: "rgb(var(--c-faint) / <alpha-value>)",
        white: "rgb(var(--c-white) / <alpha-value>)",
        black: "rgb(var(--c-black) / <alpha-value>)",
        accent: "#A855F7",
        "grad-from": "#7C3AED",
        "grad-to": "#C026D3",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        site: "76rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  // Touch screens fire false hovers on tap; hover: only applies with a mouse.
  future: { hoverOnlyWhenSupported: true },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;
