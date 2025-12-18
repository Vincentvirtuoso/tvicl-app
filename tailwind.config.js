/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        secondary: "#F59E0B",
        background: "#FFFFFF",
        text: "#000000",
        accent: "#10B981",
        light: {
          DEFAULT: "#F3F4F6",
          100: "#FFFFFF",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
        dark: {
          DEFAULT: "#1F2937",
          100: "#111827",
          200: "#1F2937",
          300: "#374151",
          400: "#4B5563",
          500: "#6B7280",
          600: "#9CA3AF",
          700: "#D1D5DB",
          800: "#E5E7EB",
          900: "#F3F4F6",
        },
      },
    },
  },
  plugins: [],
};
