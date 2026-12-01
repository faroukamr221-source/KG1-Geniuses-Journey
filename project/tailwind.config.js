/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Baloo Bhaijaan 2"', 'system-ui', 'sans-serif'],
        body: ['"Tajawal"', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd',
          400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9',
          800: '#5b21b6', 900: '#4c1d95',
        },
        accent: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
          400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309',
        },
        sky2: {
          400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7',
        },
        mint: {
          400: '#34d399', 500: '#10b981', 600: '#059669',
        },
        pink2: {
          400: '#f472b6', 500: '#ec4899', 600: '#db2777',
        },
        coral: {
          400: '#fb7185', 500: '#f43f5e',
        },
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(0.8)', opacity: '0' }, '60%': { transform: 'scale(1.08)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        bounce2: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        floaty: { '0%,100%': { transform: 'translateY(0) rotate(0)' }, '50%': { transform: 'translateY(-18px) rotate(4deg)' } },
        shake: { '0%,100%': { transform: 'translateX(0)' }, '25%': { transform: 'translateX(-8px)' }, '75%': { transform: 'translateX(8px)' } },
        sparkle: { '0%,100%': { transform: 'scale(0.6) rotate(0)', opacity: '0.4' }, '50%': { transform: 'scale(1.2) rotate(180deg)', opacity: '1' } },
        starburst: { '0%': { transform: 'scale(0) rotate(-45deg)', opacity: '0' }, '100%': { transform: 'scale(1.4) rotate(0)', opacity: '0' } },
        slideUp: { '0%': { transform: 'translateY(30px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(251,191,36,0.7)' }, '70%': { boxShadow: '0 0 0 18px rgba(251,191,36,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(251,191,36,0)' } },
        confetti: { '0%': { transform: 'translateY(-10vh) rotate(0)', opacity: '1' }, '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' } },
      },
      animation: {
        pop: 'pop 0.4s ease-out',
        bounce2: 'bounce2 1.4s ease-in-out infinite',
        wiggle: 'wiggle 0.6s ease-in-out infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        shake: 'shake 0.4s ease-in-out',
        sparkle: 'sparkle 1.6s ease-in-out infinite',
        starburst: 'starburst 0.8s ease-out',
        slideUp: 'slideUp 0.5s ease-out',
        pulseRing: 'pulseRing 1.6s ease-out infinite',
        confetti: 'confetti linear forwards',
      },
    },
  },
  plugins: [],
};
