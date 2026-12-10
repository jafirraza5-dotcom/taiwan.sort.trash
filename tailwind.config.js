/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1E293B',
          soft: '#475569',
          faint: '#94A3B8',
        },
        paper: '#F8FAFC',
        jade: {
          50: '#F0F7F3',
          100: '#DCEDE4',
          200: '#BBDBC9',
          300: '#8FC0A6',
          400: '#5E9E7E',
          500: '#3D7E62',
          600: '#2C6A50',
          700: '#0F5132',
          800: '#0C4229',
          900: '#09321F',
        },
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Noto Sans TC', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
