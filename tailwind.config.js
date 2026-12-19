/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A8A',
          50: '#EEF2FF',
          100: '#E0E7FF',
          400: '#3B5BC7',
          500: '#2547A0',
          600: '#1E3A8A',
          700: '#152B66',
          800: '#0F1F4A',
          900: '#0A1533',
        },
        accent: {
          DEFAULT: '#F5A623',
          50: '#FFF7E8',
          400: '#F7B84D',
          500: '#F5A623',
          600: '#D6890C',
        },
        ink: '#111827',
        muted: '#6B7280',
        line: '#D1D5DB',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        ticket: '0 1px 2px rgba(15, 31, 74, 0.06), 0 8px 24px rgba(15, 31, 74, 0.08)',
      },
    },
  },
  plugins: [],
};
