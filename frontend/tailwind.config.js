/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emergency: {
          critical: '#dc2626', // Red
          high: '#ea580c',     // Orange
          medium: '#ca8a04',   // Yellow
          low: '#16a34a',      // Green
          dark: '#0f172a',     // Slate-900
        }
      }
    },
  },
  plugins: [],
}