/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['monospace'],
      },
      animation: {
        'pixel-bounce': 'pixelBounce 0.6s ease-in-out',
        'pixel-slide-in': 'pixelSlideIn 0.4s ease-out',
        'pixel-slide-out': 'pixelSlideOut 0.3s ease-in',
        'pixel-shake': 'pixelShake 0.5s ease-in-out',
        'pixel-glow': 'pixelGlow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        pixelBounce: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pixelSlideIn: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pixelSlideOut: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        pixelShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-2px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(2px)' },
        },
        pixelGlow: {
          '0%': { boxShadow: '0 0 5px #00ff00, 0 0 10px #00ff00' },
          '100%': { boxShadow: '0 0 10px #00ff00, 0 0 20px #00ff00, 0 0 30px #00ff00' },
        },
      },
    },
  },
  plugins: [],
}