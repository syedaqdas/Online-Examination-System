/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d12",
        panel: "#151922",
        line: "#2b313d",
        mint: "#65dfc7",
        amber: "#f3c76b",
        coral: "#ff8578"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(0, 0, 0, 0.28)"
      }
    }
  },
  plugins: []
};
