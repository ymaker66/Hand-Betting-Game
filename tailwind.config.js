/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mahjong: {
          bamboo: '#2ecc71',
          circle: '#3498db',
          character: '#e74c3c',
          dragon: '#9b59b6',
          wind: '#34495e',
          white: '#ecf0f1',
          red: '#c0392b',
          green: '#27ae60',
        },
        hand: {
          bg: '#1a1a2e',
          card: '#16213e',
          accent: '#0f3460',
        },
      },
      animation: {
        'flip': 'flip 0.6s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-win': 'pulseWin 0.5s ease-in-out infinite alternate',
        'pulse-lose': 'pulseLose 0.5s ease-in-out infinite alternate',
      },
      keyframes: {
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '50%': { transform: 'rotateY(90deg)' },
          '100%': { transform: 'rotateY(0deg)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pulseWin: {
          '0%': { boxShadow: '0 0 0 0 rgba(46, 204, 113, 0.7)' },
          '100%': { boxShadow: '0 0 20px 10px rgba(46, 204, 113, 0)' },
        },
        pulseLose: {
          '0%': { boxShadow: '0 0 0 0 rgba(231, 76, 60, 0.7)' },
          '100%': { boxShadow: '0 0 20px 10px rgba(231, 76, 60, 0)' },
        },
      },
    },
  },
  plugins: [],
}
