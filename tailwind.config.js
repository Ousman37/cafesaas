/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Your custom color names that map to amber palette
        primary: {
          DEFAULT: '#92400e', // amber-800
          dark: '#78350f',    // amber-900
          light: '#b45309',   // amber-700
        },
        accent: {
          DEFAULT: '#f59e0b', // amber-500
          light: '#fbbf24',   // amber-400
          dark: '#d97706',    // amber-600
        },
        cream: '#fffbeb', // amber-50
      },
    },
  },
  plugins: [],
}