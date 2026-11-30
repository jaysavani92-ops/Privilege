/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fbf7ee',
          100: '#f5ecd5',
          200: '#edd8aa',
          300: '#e3be75',
          400: '#d9a144',
          500: '#c58425',
          600: '#aa661c',
          700: '#874b19',
          800: '#6f3d1b',
          900: '#5c331a',
        },
        royal: {
          50: '#f4f6fa',
          100: '#e5eaf3',
          200: '#ccd8e8',
          300: '#a3bed9',
          400: '#739fc4',
          500: '#5082ad',
          600: '#3d6790',
          700: '#325375',
          800: '#2c4762',
          900: '#1a2737',
          950: '#0f1722',
        }
      }
    },
  },
  plugins: [],
}
