// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      textShadow: {
        lg: "2px 2px 4px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};
