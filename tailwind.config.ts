import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#D4A574", // Caramel principal
          50: "#FDF8F3",
          100: "#F9EDE0",
          200: "#F2D6B8",
          300: "#E8BE8F",
          400: "#DCA666",
          500: "#D4A574", // Base
          600: "#C8955A",
          700: "#B8834A",
          800: "#9A6D3E",
          900: "#7D5632",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#E8C4A0",
          50: "#FDF9F5",
          100: "#F8F0E8",
          200: "#F0DCC8",
          300: "#E8C4A0", // Base
          400: "#DFB088",
          500: "#D69C70",
          600: "#CD8858",
          700: "#B8734A",
          800: "#9A5F3E",
          900: "#7C4B32",
          foreground: "#2D2520",
        },
        accent: {
          DEFAULT: "#A08660",
          50: "#F5F2EE",
          100: "#E8E0D6",
          200: "#D4C4B0",
          300: "#BFA88A",
          400: "#AA8C64",
          500: "#A08660", // Base
          600: "#8F7654",
          700: "#7E6648",
          800: "#6D563C",
          900: "#5C4630",
          foreground: "#FFFFFF",
        },
        neutral: {
          DEFAULT: "#FAF8F5", // Beige très clair
          50: "#FEFDFB",
          100: "#FAF8F5", // Base
          200: "#F5F1EB",
          300: "#F0EAE1",
          400: "#EBE3D7",
          500: "#E6DCCD",
          600: "#D1C7B8",
          700: "#BCB2A3",
          800: "#A79D8E",
          900: "#928879",
        },
        surface: "#FFFFFF",
        text: {
          primary: "#2D2520", // Marron très foncé
          secondary: "#4A3F35", // Marron foncé
          muted: "#6B5A47", // Marron moyen
          light: "#8B7355", // Marron clair
        },
        // Couleurs système avec harmonie
        success: "#22C55E",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6",
        // shadcn colors
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1.5rem", // Plus arrondi comme dans les images
        "2xl": "2rem",
        "3xl": "2.5rem",
      },
      backgroundImage: {
        "gradient-warm": "linear-gradient(135deg, #D4A574 0%, #E8C4A0 50%, #A08660 100%)",
        "gradient-soft": "linear-gradient(135deg, #FAF8F5 0%, #F5F1EB 100%)",
        "gradient-primary": "linear-gradient(135deg, #DCA666 0%, #D4A574 50%, #C8955A 100%)",
      },
      boxShadow: {
        warm: "0 10px 25px -5px rgba(212, 165, 116, 0.1), 0 4px 6px -2px rgba(212, 165, 116, 0.05)",
        soft: "0 4px 6px -1px rgba(45, 37, 32, 0.1), 0 2px 4px -1px rgba(45, 37, 32, 0.06)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-in": "slide-in 0.6s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config