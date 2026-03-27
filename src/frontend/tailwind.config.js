/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['"Fredoka One"', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring))",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary))",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary))",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive))",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted))",
          foreground: "oklch(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "oklch(var(--accent))",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        kids: {
          yellow: 'oklch(0.90 0.18 95)',
          blue: 'oklch(0.60 0.19 230)',
          green: 'oklch(0.55 0.18 145)',
          orange: 'oklch(0.72 0.20 50)',
          pink: 'oklch(0.72 0.20 0)',
          purple: 'oklch(0.65 0.20 295)',
          red: 'oklch(0.62 0.22 25)',
          sky: 'oklch(0.75 0.14 215)',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "3rem",
      },
      boxShadow: {
        cartoon: "4px 4px 0px rgba(0,0,0,0.2)",
        "cartoon-lg": "6px 6px 0px rgba(0,0,0,0.2)",
        "kids-glow": "0 0 30px oklch(0.90 0.18 95 / 0.5)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
