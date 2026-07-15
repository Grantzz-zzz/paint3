/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primer: '#FBF8F3', ink: '#241C18', cream: '#F3E9D8',
        maroon: '#7A2020', gold: '#D6A21E', terra: '#C6612F',
        forest: '#1F4A33', teal: '#2E5C63'
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Manrope', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
}
