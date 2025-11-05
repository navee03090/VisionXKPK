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
          start: '#00C9A7',
          end: '#92FE9D',
        },
        secondary: {
          start: '#6A11CB',
          end: '#2575FC',
        },
        accent: {
          start: '#FF6B6B',
          end: '#FFD93D',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00C9A7 0%, #92FE9D 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #6A11CB 0%, #2575FC 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)',
        'gradient-subtle': 'linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)',
      },
    },
  },
  plugins: [],
}

