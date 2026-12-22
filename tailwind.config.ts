import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand green, taken from the logo
        green: {
          50: "#E3ECE6",
          100: "#C9DACF",
          300: "#6E8F7A",
          500: "#2C5239",
          700: "#1F3D2B",
          800: "#172F21",
          900: "#0F2218",
          950: "#091510",
        },
        // Steel blue accent. Use the 300/200 tints for text on dark, 700 on light.
        steel: {
          100: "#DDE6EF",
          200: "#C0D0E0",
          300: "#A6BCD3",
          500: "#6789AB",
          700: "#38577A",
        },
        ink: "#0A0F14",
        paper: "#F3F5F3",
        mist: "#E6EAE7",
        slate: {
          muted: "#4E5A55", // body-muted text on paper
          line: "#CBD2CD",
        },
      },
      fontFamily: {
        serif: ['"Newsreader Variable"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Hanken Grotesk Variable"', "system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        // Fluid display sizes. Tight leading for large serif.
        "display-xl": ["clamp(3.1rem, min(8.4vw, 14.5vh), 8rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.4rem, 5.4vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.018em" }],
        "display-md": ["clamp(1.9rem, 3.6vw, 3rem)", { lineHeight: "1.08", letterSpacing: "-0.014em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        site: "88rem",
        prose: "38rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
