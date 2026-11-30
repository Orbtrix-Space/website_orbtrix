import type { Config } from "tailwindcss";

/* Orbtrix design tokens. Black and white. The accent (#A855F7) appears only on hover. */
export default {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        surface: "#0A0A0A",
        raised: "#141414",
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.16)",
        ink: "#FFFFFF",
        muted: "#A3A3A3",
        faint: "#6B6B6B",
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
