/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#000000",
          bgSecondary: "#0A0A0A",
          silver: "#E5E5E7",
          silverDark: "#8E8E93",
          charcoal: "#1D1D1F",
          accent: "#FFFFFF"
        }
      },
      borderRadius: {
        '2xl': '24px',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'grid-scroll': 'grid-scroll 40s linear infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'float-medium': 'float-medium 6s ease-in-out infinite',
        'float-fast': 'float-fast 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
      },
      keyframes: {
        'grid-scroll': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(50px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(-1deg)' },
        },
        'float-fast': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-4px) rotate(0.5deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.2', filter: 'blur(30px)' },
          '50%': { opacity: '0.4', filter: 'blur(45px)' },
        }
      },
      boxShadow: {
        'apple-card': '0 4px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'apple-card-hover': '0 10px 40px rgba(255, 255, 255, 0.05), 0 4px 30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'apple-button': '0 2px 4px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
