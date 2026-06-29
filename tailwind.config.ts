import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          secondary: '#1E40AF',
          accent: '#60A5FA',
        },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        divider: '#CBD5E1',
        heading: '#0F172A',
        body: '#475569',
        muted: '#94A3B8',
        placeholder: '#CBD5E1',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        info: '#3B82F6',
        purple: '#8B5CF6',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      fontSize: {
        'section': ['16px', { lineHeight: '22px', fontWeight: '600' }],
        'card': ['14px', { lineHeight: '20px', fontWeight: '600' }],
        'table': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'table-header': ['12px', { lineHeight: '16px', fontWeight: '500', letterSpacing: '0.05em', textTransform: 'uppercase' }],
        'sidebar': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'button': ['13px', { lineHeight: '18px', fontWeight: '600' }],
        'badge': ['11px', { lineHeight: '14px', fontWeight: '500' }],
        'helper': ['11px', { lineHeight: '14px', fontWeight: '400' }],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-in-out',
        'slide-up': 'slideUp 300ms ease-out',
        'slide-down': 'slideDown 250ms ease-in-out',
        'scale-in': 'scaleIn 250ms ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'dropdown': 'dropdown 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        dropdown: {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
