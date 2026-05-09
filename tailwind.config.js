/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          950: "#050816",
          900: "#0b1023",
          800: "#131a37"
        }
      },
      boxShadow: {
        neon: "0 0 30px rgba(34, 211, 238, 0.18)",
        magenta: "0 0 30px rgba(244, 114, 182, 0.18)"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSlow: "pulse 4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};
