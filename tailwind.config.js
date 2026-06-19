/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#07091A',
          surface: '#0E1628',
          elevated: '#152040',
          input: '#0A1022',
        },
        border: {
          DEFAULT: '#1C2E50',
          focus: '#1D6FE8',
        },
        gold: {
          DEFAULT: '#F5A623',
          light: '#FFCB6B',
          dark: '#C47D0E',
        },
        blue: {
          DEFAULT: '#1D6FE8',
          light: '#4E94FF',
          neon: '#00B8FF',
        },
        text: {
          primary: '#E8EDF8',
          secondary: '#8A9BC4',
          muted: '#4A5980',
        },
        status: {
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          info: '#3B82F6',
        },
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
};
