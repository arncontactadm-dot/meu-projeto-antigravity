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
          DEFAULT: '#B91C1C', // Dark red
          dark: '#991B1B',
          light: '#DC2626',
        },
        secondary: {
          DEFAULT: '#D4AF37', // Soft gold
          dark: '#B8962E',
        },
        dark: {
          DEFAULT: '#0A0A0A', // Premium black
          card: '#141414',
          border: '#262626',
        },
        light: {
          DEFAULT: '#FDFBF7', // Warm white
          muted: '#A3A3A3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
