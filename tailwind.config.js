/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          subtle: '#EFF6FF',
          dark: '#004ac6',
        },
        accent: {
          DEFAULT: '#F97316',
          hover: '#EA580C',
          soft: '#FFEDD5',
        },
        surface: {
          DEFAULT: '#f8f9ff',
          muted: '#F8FAFC',
          container: '#e5eeff',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
