import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm, premium beauty-editorial palette
        ink: {
          DEFAULT: "#211B17", // near-black warm
          soft: "#3A322B",
        },
        cream: "#FAF6EF", // page background
        sand: "#EFE7DA", // muted section background
        linen: "#F4EDE2",
        clay: {
          DEFAULT: "#B26049", // primary accent (terracotta/rose)
          deep: "#8F4A37",
          soft: "#D9B6A6",
        },
        sage: "#6E7763", // secondary muted accent
        muted: "#6B635B", // secondary body text
      },
      fontFamily: {
        // Wired to next/font CSS variables in app/layout.tsx
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(33,27,23,0.04), 0 12px 32px -16px rgba(33,27,23,0.18)",
        lift: "0 24px 60px -28px rgba(33,27,23,0.30)",
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
