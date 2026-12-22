/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Raleway', 'sans-serif'],
        mono: ['Courier Prime', 'monospace'],
      },
      colors: {
        blue: {
          300: '#ffd97e',
          400: '#f5a623',
          500: '#e07820',
          600: '#c9650a',
          700: '#a84800',
        },
        navy: {
          900: '#0f0c02',
          800: '#120e03',
          700: '#0e0b02',
          600: '#1a2952',
          500: '#233860',
          400: '#2c4473',
        }
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(135deg, #c9650a 0%, #e07820 30%, #f5a623 60%, #c9650a 100%)',
        'blue-shimmer': 'linear-gradient(90deg, #e07820 0%, #f5a623 25%, #ffd97e 50%, #f5a623 75%, #e07820 100%)',
        'dark-tech': 'linear-gradient(180deg, #0a0f1e 0%, #0d1526 50%, #111f3a 100%)',
      },
      animation: {
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { backgroundPosition: '200% center' },
          '50%': { backgroundPosition: '-200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
