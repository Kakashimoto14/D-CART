/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Archivo", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#fff3ee",
          100: "#ffe2d7",
          200: "#ffc8b5",
          300: "#ffa78d",
          400: "#ff8567",
          500: "#ff6b4a",
          600: "#ef5536",
          700: "#ca4329",
          800: "#9f3724",
          900: "#7b2f22"
        },
        ink: "#0d1b2a",
        navy: "#0d1b2a",
        coral: {
          50: "#fff0ea",
          100: "#ffd8cb",
          200: "#ffc1ad",
          300: "#ff9d7f",
          400: "#ff8363",
          500: "#ff6b4a",
          600: "#ef5536",
          700: "#cc4429"
        },
        cream: "#eef2f5",
        tag: { DEFAULT: "#ffd23f", 100: "#fff3c4", 600: "#e0b000" },
        charcoal: "#2b3137",
        cool: "#b8bec6",
        grocery: {
          50: "#ecfdf3",
          100: "#d1fae0",
          500: "#16a34a",
          700: "#116936"
        },
        accent: "#f97316"
      },
      borderRadius: {
        xl: "0.5rem",
        "2xl": "0.625rem",
        "3xl": "0.75rem"
      },
      boxShadow: {
        panel: "0 1px 2px rgba(13, 27, 42, 0.05)",
        card: "0 1px 2px rgba(13, 27, 42, 0.08)",
        soft: "0 1px 2px rgba(13, 27, 42, 0.05)",
        lift: "0 14px 30px -12px rgba(13, 27, 42, 0.35)"
      }
    }
  },
  plugins: []
};
