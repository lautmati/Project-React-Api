// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        gradientMove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        gradientMove: "gradientMove 15s ease infinite",
      },
    },
  },
};

// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        gradientMove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(40px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        gradientMove: "gradientMove 15s ease infinite",
        fadeInUp: "fadeInUp 1s ease forwards",
      },
    },
  },
};
