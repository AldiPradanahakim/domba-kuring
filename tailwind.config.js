/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F5F8EF",
          light: "#FFFFFF",
          dark: "#E6EFDD",
        },
        charcoal: {
          DEFAULT: "#14331A",
          soft: "#1C4213",
          muted: "#52634F",
        },
        brick: {
          DEFAULT: "#E2582A",
          dark: "#B8431A",
          light: "#F06B3A",
        },
        turmeric: {
          DEFAULT: "#F2A33A",
          light: "#FFC76B",
          dark: "#C9861F",
        },
        leaf: {
          DEFAULT: "#2F6A20",
          light: "#3E8236",
          dark: "#1C4213",
        },
      },
      fontFamily: {
        heading: ['"Fraunces"', "Georgia", "serif"],
        body: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -14px rgba(20, 51, 26, 0.16)",
        ticket: "6px 6px 0 0 rgba(20, 51, 26, 0.12)",
        lift: "0 18px 40px -18px rgba(20, 51, 26, 0.35)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
