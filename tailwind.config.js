/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c9a24b',
        'gold-light': '#e6cd8f',
        ink: '#0b0b10',
        'ink-soft': '#15151d',
      },
      fontFamily: {
        serif: ['Georgia', 'Cormorant Garamond', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
