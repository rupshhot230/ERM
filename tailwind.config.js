/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1C1C1C', // Deep Carbon Charcoal from reference swatch
          light: '#2E2E2E',
          dark: '#121212',
        },
        secondary: {
          DEFAULT: '#FA820A', // Vibrant Energetic Orange from reference swatch
          light: '#FB9B38',
          dark: '#E07106',
        },
        brand: {
          cream: '#FAF3E2',
          sand: '#F5E8C7',
          orange: '#FA820A',
          charcoal: '#1C1C1C',
        },
        success: '#22C55E',
        danger: '#EF4444',
        warning: '#F59E0B',
        dark: {
          bg: '#0F172A',
          surface: '#1E293B',
          border: '#334155',
          text: '#F8FAFC',
          muted: '#94A3B8'
        },
        light: {
          bg: '#FAF3E2',       // Warm Off-White Cream from reference swatch (top band)
          surface: '#FFFFFF',  // Clean Surface
          sand: '#F5E8C7',     // Soft Sand from reference swatch (second band)
          border: '#EADBBE',   // Harmonious subtle warm border
          text: '#1C1C1C',     // Deep Charcoal text from reference swatch (bottom band)
          muted: '#78716C'     // Muted warm stone
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
