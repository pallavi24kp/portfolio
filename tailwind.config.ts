import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        foundry: {
          ground: "var(--foundry-ground)",
          surface: "var(--foundry-surface)",
          elevated: "var(--foundry-elevated)",
          border: "var(--foundry-border)",
          "border-hover": "var(--foundry-border-hover)",
        },
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
        },
        signal: {
          cobalt: "var(--signal-cobalt)",
          "cobalt-subtle": "var(--signal-cobalt-subtle)",
          "cobalt-hover": "var(--signal-cobalt-hover)",
          emerald: "#10b981",
        },
      },
    },
  },
  plugins: [],
};

export default config;
