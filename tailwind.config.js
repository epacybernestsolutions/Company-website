// tailwind.config.js
export default {
  darkMode: "class", // use class strategy
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1E40AF",        // deep blue
          light: "#3B82F6",         // lighter blue accent
          dark: "#1E3A8A",          // darker blue for depth
        },
        accent: {
          DEFAULT: "#F97316",       // orange accent
          light: "#FB923C",
          dark: "#C2410C",
        },
        neutral: {
          light: "#F8FAFC",         // light backgrounds
          DEFAULT: "#CBD5E1",       // mid-tone
          dark: "#0F172A",          // deep neutral for dark mode
        },
      },
    },
  },
  plugins: [],
};
