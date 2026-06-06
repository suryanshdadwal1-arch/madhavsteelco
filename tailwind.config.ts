import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#082B4C",
        madhav: "#0B5FA5",
        industrial: "#1D75BB",
        accent: "#FFD200",
        lightbg: "#F5F8FA",
        steel: "#5E6871",
        ink: "#15202B",
      },
      boxShadow: {
        premium: "0 22px 60px rgba(8, 43, 76, 0.12)",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
