/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: '#315F48',
        brand: {
          50: '#fdfbf7',
          100: '#fbf4ea',
          200: '#f6e4cc',
          300: '#efcba2',
          400: '#e5aa6e',
          500: '#dc8c42',
          600: '#c36e31',
          700: '#9f5027',
          800: '#804126',
          900: '#6a3622',
        },
        village: {
          amber: '#f59e0b',
          emerald: '#10b981',
          sky: '#0284c7',
          rose: '#f43f5e',
          sand: '#fef3c7',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 30px rgba(49, 95, 72, 0.12)',
      },
    },
  },
  plugins: [],
}
