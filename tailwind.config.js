/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Deep Financial Navy
        navy: {
          950: '#030712',
          900: '#0c1a2e',
          800: '#112240',
          700: '#1a2d4a',
        },
        // Secondary - Charcoal/Slate
        slate: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
        },
        // Accent - Refined Gold/Champagne
        gold: {
          700: '#8a6b1e',
          600: '#a8842a',
          500: '#c49d3b',
          400: '#d4b259',
          300: '#e2ca86',
          200: '#efe0b4',
          100: '#f7efd7',
          50: '#fbf7eb',
        },
        // Metallic Silver
        silver: {
          500: '#94a3b8',
          400: '#a8b5c8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
        },
        // Surface
        paper: '#ffffff',
        stone: '#f8fafc',
        mist: '#f0f4f8',
        // Text
        ink: '#0f172a',
        'ink-2': '#1e293b',
        'ink-muted': '#64748b',
        'on-dark': '#f8fafc',
        'on-dark-muted': '#94a3b8',
        // Semantic
        line: 'rgba(15, 23, 42, 0.08)',
        'line-strong': 'rgba(15, 23, 42, 0.15)',
        focus: '#c8a951',
        // 3D Materials
        'metal-dark': '#1a2d4a',
        'metal-mid': '#2a3d5a',
        'metal-light': '#3a4d6a',
        'glass-bg': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        display: ['General Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['General Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'sm': ['clamp(0.875rem, 0.825rem + 0.25vw, 1rem)', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        'base': ['clamp(1rem, 0.925rem + 0.375vw, 1.125rem)', { lineHeight: '1.6', letterSpacing: '0' }],
        'lg': ['clamp(1.125rem, 1.025rem + 0.5vw, 1.25rem)', { lineHeight: '1.6', letterSpacing: '-0.01em' }],
        'xl': ['clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)', { lineHeight: '1.5', letterSpacing: '-0.02em' }],
        '2xl': ['clamp(1.5rem, 1.3rem + 1vw, 1.875rem)', { lineHeight: '1.4', letterSpacing: '-0.03em' }],
        '3xl': ['clamp(1.875rem, 1.6rem + 1.375vw, 2.5rem)', { lineHeight: '1.25', letterSpacing: '-0.035em' }],
        '4xl': ['clamp(2.25rem, 1.85rem + 2vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.04em' }],
        '5xl': ['clamp(3rem, 2.3rem + 3.5vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.05em' }],
        '6xl': ['clamp(3.75rem, 2.7rem + 5.25vw, 7rem)', { lineHeight: '0.93', letterSpacing: '-0.05em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '22px',
        'xl': '32px',
        'full': '9999px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(15, 23, 42, 0.08)',
        'glass-lg': '0 20px 60px -15px rgba(15, 23, 42, 0.15)',
        'gold': '0 20px 40px -15px rgba(200, 169, 81, 0.4)',
        'gold-lg': '0 30px 60px -20px rgba(200, 169, 81, 0.5)',
        'elevation-1': '0 2px 8px rgba(15, 23, 42, 0.06)',
        'elevation-2': '0 8px 24px rgba(15, 23, 42, 0.1)',
        'elevation-3': '0 20px 40px rgba(15, 23, 42, 0.12)',
        'elevation-4': '0 40px 80px -20px rgba(15, 23, 42, 0.15)',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(.22,1,.36,1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}