/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        surface: {
          light: '#F7F7F8',
          dark: '#0B0F17',
        },
        card: {
          light: '#FFFFFF',
          dark: '#131926',
        },
        accent: {
          red: '#E11D48',
        },
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(15, 23, 42, 0.06), 0 1px 3px 0 rgba(15, 23, 42, 0.04)',
        'soft-dark': '0 4px 20px -4px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
