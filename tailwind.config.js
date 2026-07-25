/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          light: '#EFF6FF',
        },
        wood: {
          DEFAULT: '#1E3A8A',
          light: '#1D4ED8',
          pale: '#EFF6FF',
          border: '#BFDBFE',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
        },
        app: {
          DEFAULT: '#F9FAFB',
          dark: '#0F172A',
        },
      },
    },
  },
  plugins: [],
}
