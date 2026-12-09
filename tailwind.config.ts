import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16181B",
        "ink-2": "#3B4046",
        muted: "#6C7178",
        paper: "#F3F2EF",
        "paper-2": "#EBEAE5",
        "paper-3": "#E2E0DA",
        slate: "#2C353E",
        "slate-2": "#39434D",
        brick: "#8E2A22",
        "brick-deep": "#6F201A",
        "brick-ink": "#F6E9E6",
        "brick-soft": "#E7B4AC",
        line: "rgba(22,24,27,.14)",
        "line-soft": "rgba(22,24,27,.08)",
        "line-dark": "rgba(246,242,236,.16)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "Times New Roman", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        f1: ["clamp(.82rem,.8rem + .1vw,.9rem)", { lineHeight: "1.5" }],
        f0: ["clamp(1rem,.97rem + .15vw,1.09rem)", { lineHeight: "1.6" }],
        f2: ["clamp(1.2rem,1.1rem + .4vw,1.4rem)", { lineHeight: "1.5" }],
        f3: ["clamp(1.5rem,1.3rem + .8vw,2rem)", { lineHeight: "1.2" }],
        f4: ["clamp(2rem,1.6rem + 1.9vw,3.1rem)", { lineHeight: "1.08" }],
        f5: ["clamp(2.6rem,1.9rem + 3.2vw,4.6rem)", { lineHeight: "1.04" }],
        f6: ["clamp(3.1rem,2.1rem + 4.6vw,6rem)", { lineHeight: "1.02" }],
      },
      maxWidth: {
        shell: "1240px",
      },
      letterSpacing: {
        label: ".18em",
      },
    },
  },
  plugins: [],
};

export default config;
