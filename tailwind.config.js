/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'deep-black': '#000000',
        'vibrant-orange': '#FF6600',
        'metallic-silver': '#C0C0C0',
      },
      fontFamily: {
        'mono-futuristic': ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
