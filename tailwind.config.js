/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ['./App.tsx', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3b82f6', // Change this to match your brand color
        },
        zinc: {
          400: '#a1a1aa',
          800: '#27272a',
          900: '#18181b',
        },
      },
    },
  },
  plugins: [],
};
