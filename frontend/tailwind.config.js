/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'portfolio-bg': '#2a313b',
        'portfolio-gold': '#ccbc9f',
      },
      fontFamily: {
        'canva': ['Canva Sans', 'Arial', 'sans-serif'],
      },
      animation: {
        'swing': 'swing 1s ease-in-out 1',
        'pulse-custom': 'pulseCustom 3s ease-in-out infinite',
        'soft-glow': 'softGlow 2s ease-in-out infinite',
      },
      keyframes: {
        swing: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(15deg)' },
          '40%': { transform: 'rotate(-10deg)' },
          '60%': { transform: 'rotate(5deg)' },
          '80%': { transform: 'rotate(-2deg)' },
        },
        pulseCustom: {
          '0%, 100%': { transform: 'translateX(-50%) scale(1)' },
          '50%': { transform: 'translateX(-50%) scale(0.98)' },
        },
        softGlow: {
          '0%, 100%': { 
            filter: 'drop-shadow(0 0 15px rgba(138, 43, 226, 0.6)) drop-shadow(0 0 30px rgba(138, 43, 226, 0.3)) brightness(1.1)' 
          },
          '50%': { 
            filter: 'drop-shadow(0 0 25px rgba(186, 85, 211, 0.8)) drop-shadow(0 0 45px rgba(186, 85, 211, 0.4)) brightness(1.2)' 
          },
        },
      },
    },
  },
  plugins: [],
}

