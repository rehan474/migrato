import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { lg: "1024px", xl: "1200px", "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#2B2E77",
          50: "#EEEEFA",
          600: "#2B2E77",
          700: "#22254F",
          900: "#171A3D",
        },
        green: {
          DEFAULT: "#25B579",
          50: "#E9FBF3",
          600: "#25B579",
          700: "#1C8F5F",
        },
        migdark: "#0A2A19",
        miglight: "#F7F9FC",
      },
      fontFamily: {
        display: ["'Sora'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(43,46,119,0.18)",
        cardHover: "0 20px 45px -15px rgba(43,46,119,0.28)",
      },
      keyframes: {
        "route-draw": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "route-draw": "route-draw 2.4s ease forwards",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
