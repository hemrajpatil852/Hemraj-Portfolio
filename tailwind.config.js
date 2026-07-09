/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#0A0F1C',
          50: '#F4F6FA',
          100: '#E7ECF5',
          200: '#B8C2D9',
          300: '#7C89A3',
          400: '#4C5872',
          500: '#223055',
          600: '#161F38',
          700: '#10182B',
          800: '#0C1220',
          900: '#0A0F1C',
        },
        amber: {
          DEFAULT: '#F2A65A',
          light: '#F7C384',
          dark: '#C97F35',
        },
        teal: {
          DEFAULT: '#5EEAD4',
          dark: '#2DD4BF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radar-grid':
          'linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '36px 36px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        drift: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        blink: 'blink 1.4s step-end infinite',
        rise: 'rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        drift: 'drift 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
