/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        display: ['"Orbitron"', 'sans-serif'],
        zh: ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        neon: {
          pink: '#ff2d95',
          cyan: '#00fff0',
          yellow: '#faff00',
          purple: '#b537f2',
        },
        ink: {
          900: '#05060a',
          800: '#0a0d18',
          700: '#121625',
        }
      },
      animation: {
        'scan': 'scan 6s linear infinite',
        'flicker': 'flicker 3s infinite',
        'glitch-1': 'glitch1 2.5s infinite',
        'glitch-2': 'glitch2 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.85 },
          '52%': { opacity: 1 },
          '53%': { opacity: 0.9 },
        },
        glitch1: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        glitch2: {
          '0%, 100%': { transform: 'translate(0)' },
          '25%': { transform: 'translate(1px, -1px)' },
          '50%': { transform: 'translate(-1px, 1px)' },
          '75%': { transform: 'translate(1px, 1px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: 0.8 },
          '100%': { transform: 'scale(2)', opacity: 0 },
        },
        gridMove: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(50px, 50px)' },
        },
      },
    },
  },
  plugins: [],
}
