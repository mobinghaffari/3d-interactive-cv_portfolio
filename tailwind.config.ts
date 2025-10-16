import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji'],
      },
      colors: {
        primary: {
          DEFAULT: '#6366f1',
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(99,102,241,0.35)',
        glowStrong: '0 0 80px rgba(99,102,241,0.45)',
      },
      backgroundImage: {
        'radial-faint': 'radial-gradient(800px 400px at 80% 70%, rgba(168,85,247,0.12), transparent 60%)',
        'radial-strong': 'radial-gradient(1000px 500px at 20% 20%, rgba(99,102,241,0.15), transparent 60%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'slow-spin': 'spin 20s linear infinite',
        'float': 'float 8s ease-in-out infinite',
        'pulse-soft': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;


