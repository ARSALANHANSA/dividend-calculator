import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark navy palette with emerald highlights. Token names describe roles,
        // so "ink" is the main text color and "paper" the page background.
        paper: "#0A1222",
        surface: "#101B2F",
        raised: "#16233B",
        line: "#22324D",
        // Form field borders: at least 3:1 against the field and the card behind it.
        field: "#64789C",
        muted: "#93A3BB",
        ink: "#E7EEF8",
        accent: {
          DEFAULT: "#34D399",
          // Hover state for accent buttons: lighter on a dark background.
          dark: "#6EE7B7",
          soft: "#0F2E2A",
          // Text on an accent background.
          ink: "#05261D",
        },
        danger: "#F87171",
        warn: "#FBBF24",
        chart: {
          principal: "#3B5B8C",
          contributions: "#38BDF8",
          dividends: "#34D399",
          growth: "#A7F3D0",
        },
      },
      fontFamily: {
        display: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
