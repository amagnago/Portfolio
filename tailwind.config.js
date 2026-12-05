/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0812",
        surface: "#13101f",
        "surface-2": "#1b1630",
        line: "rgba(255,255,255,0.08)",
        accent: "#a855f7",
        "accent-dark": "#7c3aed",
        "accent-soft": "#d8b4fe",
        ink: "#f4efff",
        muted: "#a79fc0",
        dim: "#6f6889",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "72rem",
      },
    },
  },
  plugins: [],
};
