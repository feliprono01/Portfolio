import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        ui: ["var(--font-ui)"],
        title: ["var(--font-title)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        xp: {
          blue: "var(--xp-blue)",
          face: "var(--xp-face)",
          line: "var(--xp-line)",
          muted: "var(--xp-muted)",
          link: "var(--xp-link)",
          heading: "#0b3fa8",
          green: "var(--xp-green)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
