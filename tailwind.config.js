/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F9F4F0",
        paper2: "#F1EAE3",
        card: "#FFFFFF",
        ink: "#1B1A18",
        ink2: "#2A2825",
        muted: "#6E6A62",
        line: "#E4DED2",
        accent: "#111010",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ['"Poppins"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "spin-slow": "spinSlow 18s linear infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(.2,.7,.3,1) both",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
