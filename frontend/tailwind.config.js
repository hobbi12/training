/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        '930': '930px', // Custom width of 930px
      },
      boxShadow: {
        'custom-light': '0 4px 8px rgba(0, 0, 0, 0.1)',
        'custom-dark': '0 10px 20px rgba(0, 0, 0, 0.2)',
        'red': '0 4px 15px rgba(255, 0, 0, 0.5)',
        'blue': '0 4px 15px rgba(0, 0, 255, 0.5)',
        'dark-blue': '0 4px 15px rgba(0, 0, 139, 0.5)', // Customize the values as needed
        'glow-blue': '0 0 20px rgba(0, 0, 255, 0.7)', // Customize the values as needed
      },
    },
  },
  plugins: [],
}