/**
 * Functionality: Configuration file for Tailwind CSS theme and plugins.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
}
