/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    '../resources/templates/**/*.html',
    '../resources/static/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', ...defaultTheme.fontFamily.sans],
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
      },
      colors: {
        ink: {
          DEFAULT: '#111111',
          soft: '#333333',
          muted: '#666666',
          faint: '#999999',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          tint: '#F5F5F5',
          muted: '#FAFAFA',
        },
        line: {
          DEFAULT: '#E0E0E0',
          soft: '#EBEBEB',
        },
        accent: {
          DEFAULT: '#111111',
          wash: '#F0F0F0',
        },
        live: '#22C55E',
        archive: '#B08A2E',
      },
      maxWidth: {
        content: '1080px',
      },
      borderRadius: {
        card: '16px',
        btn: '11px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(17,17,17,.05), 0 1px 3px rgba(17,17,17,.04)',
        md: '0 6px 20px rgba(17,17,17,.08), 0 2px 6px rgba(17,17,17,.05)',
        lg: '0 24px 60px rgba(17,17,17,.18), 0 8px 24px rgba(17,17,17,.10)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        logoIn: {
          from: { transform: 'translateY(18px)', opacity: '0', filter: 'blur(8px)' },
          to: { transform: 'translateY(0)', opacity: '1', filter: 'blur(0)' },
        },
        logoOut: {
          from: { transform: 'translateY(0)', opacity: '1', filter: 'blur(0)' },
          to: { transform: 'translateY(-18px)', opacity: '0', filter: 'blur(8px)' },
        },
        pulse: {
          '0%': { boxShadow: '0 0 0 0 rgba(34,197,94,.45)' },
          '70%': { boxShadow: '0 0 0 6px rgba(34,197,94,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(.2,.7,.2,1) forwards',
        'logo-in': 'logoIn 0.5s cubic-bezier(.2,.7,.2,1)',
        'logo-out': 'logoOut 0.5s cubic-bezier(.2,.7,.2,1) forwards',
        'live-pulse': 'pulse 2.2s infinite',
      },
    },
  },
  plugins: [],
};
