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
          black: '#080808',
          dark: '#0c080d',
          card: 'rgba(20, 10, 16, 0.65)',
          burgundy: {
            DEFAULT: '#25070F',
            deep: '#140308',
            light: '#3e0d19',
            muted: '#2a0a14',
          },
          neon: {
            red: '#FF1744',
            magenta: '#D500F9',
          },
          white: {
            DEFAULT: '#F5F5F5',
            pure: '#FFFFFF',
            muted: '#A3A3A3',
            dim: '#737373',
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Syne', 'Cabinet Grotesk', 'sans-serif'],
        cinematic: ['Cinzel', 'Playfair Display', 'serif'],
      },
      backgroundImage: {
        'radial-gradient-hero': 'radial-gradient(circle at 50% 30%, rgba(255, 23, 68, 0.15), rgba(37, 7, 15, 0.6) 50%, #080808 90%)',
        'radial-glow-red': 'radial-gradient(circle, rgba(255, 23, 68, 0.25) 0%, rgba(255, 23, 68, 0) 70%)',
        'radial-glow-magenta': 'radial-gradient(circle, rgba(213, 0, 249, 0.2) 0%, rgba(213, 0, 249, 0) 70%)',
        'subtle-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'neon-red': '0 0 25px -5px rgba(255, 23, 68, 0.35)',
        'neon-magenta': '0 0 25px -5px rgba(213, 0, 249, 0.3)',
        'card-glow': '0 10px 30px -10px rgba(37, 7, 15, 0.7), 0 0 1px 1px rgba(255, 23, 68, 0.12)',
        'card-hover': '0 20px 40px -15px rgba(255, 23, 68, 0.2), 0 0 1px 1px rgba(213, 0, 249, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
