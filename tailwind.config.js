/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfdf6',
          100: '#fbf9eb',
          200: '#f4f0cd',
          300: '#eddca2',
          400: '#e1be65',
          500: '#d4a342',
          600: '#c48b36',
          700: '#a36c2a',
          800: '#825224',
          900: '#6b421f',
          950: '#3e220e',
        },
        luxury: {
          black: '#080808',
          dark: '#121212',
          card: '#1a1a1a',
          border: '#2a2a2a',
          muted: '#8e8e93',
          gold: '#d4a342',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #0a0a0a 0%, #151515 50%, #050505 100%)',
      }
    },
  },
  plugins: [],
}
