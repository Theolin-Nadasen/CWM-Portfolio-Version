/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060609',
          900: '#0a0a11',
          850: '#0e0e17',
          800: '#13131f',
          700: '#1c1c2c',
          600: '#2a2a3d',
        },
        gold: '#FFD166',
        'gold-dark': '#E0A100',
        'gold-soft': '#FFE9B0',
        ember: '#FF5A5F',
        cyan: '#5EE7F7',
        violet: '#A78BFA',
        red: '#FF4444',
        'red-dark': '#CC0000',
        'black-light': '#111111',
        'black-lighter': '#1a1a1a',
        'gray-dark': '#222222',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 40px -12px rgba(255, 209, 102, 0.45)',
        'glow-ember': '0 0 40px -12px rgba(255, 90, 95, 0.45)',
        'card': '0 24px 60px -30px rgba(0, 0, 0, 0.9)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float': 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.8)' },
        },
      },
      backgroundImage: {
        'grid': 'linear-gradient(rgba(255, 209, 102, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 209, 102, 0.035) 1px, transparent 1px)',
        'radial-gold': 'radial-gradient(circle at center, rgba(255, 209, 102, 0.18), transparent 65%)',
      },
      backgroundSize: {
        'grid': '56px 56px',
      },
    },
  },
  plugins: [],
}
