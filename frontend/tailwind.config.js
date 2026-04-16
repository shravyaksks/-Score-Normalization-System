/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scans all files in the src folder
  ],
  theme: {
    extend: {
      // You can add custom brand colors here
      colors: {
        brandBlue: '#1e40af',
      }
    },
  },
  plugins: [],
}