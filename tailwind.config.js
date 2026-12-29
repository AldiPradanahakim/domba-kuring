/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#EFE6D2",
          light: "#F6EFDF",
          dark: "#E1D4B8",
        },
        charcoal: {
          DEFAULT: "#1E1B16",
          soft: "#2B261E",
          muted: "#5B5447",
        },
        brick: {
          DEFAULT: "#B8432F",
          dark: "#933325",
          light: "#D25B45",
        },
        turmeric: {
          DEFAULT: "#E9A820",
          light: "#F4C860",
          dark: "#C88A0C",
        },
        leaf: {
          DEFAULT: "#3B7A28",
          light: "#5E9C45",
          dark: "#2B5B1C",
        },
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(30, 27, 22, 0.25)",
        ticket: "6px 6px 0 0 rgba(30, 27, 22, 0.14)",
        lift: "0 18px 40px -18px rgba(30, 27, 22, 0.4)",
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
