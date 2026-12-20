import type { Config } from 'tailwindcss';

/**
 * ReGenM Clinic — design system tokens.
 * Palette derived from the clinic logo/flyer: deep maroon → warm amber/gold,
 * on soft cream with charcoal text.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FBEDEC',
          100: '#F5D6D4',
          200: '#E8A9A6',
          300: '#D67B77',
          400: '#B44B48',
          500: '#96272A',
          600: '#7A0F12', // brand primary
          700: '#610B0E',
          800: '#450A0C',
          900: '#2C0708',
        },
        gold: {
          50: '#FDF8EC',
          100: '#FAEECF',
          200: '#F3DB9E',
          300: '#EBC56E',
          400: '#E2AE43',
          500: '#C8932A', // brand accent
          600: '#A4761F',
          700: '#7D5917',
          800: '#5B4010',
          900: '#3D2B0A',
        },
        amber: {
          DEFAULT: '#E9A23B', // gradient warm end (flyer)
        },
        cream: {
          DEFAULT: '#FBF1E4', // page background
          dark: '#F3E6D2',
          light: '#FEF8EF',
        },
        charcoal: {
          DEFAULT: '#2B2724', // body text
          light: '#4A4440',
          muted: '#7A716A',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // fluid display sizes for serif headings
        'display-xl': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4.5vw, 3.25rem)', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(43, 39, 36, 0.18)',
        card: '0 2px 12px -4px rgba(43, 39, 36, 0.10), 0 12px 40px -16px rgba(122, 15, 18, 0.12)',
        gold: '0 6px 24px -8px rgba(200, 147, 42, 0.45)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #7A0F12 0%, #96272A 45%, #C8932A 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(122,15,18,0.08) 0%, rgba(200,147,42,0.12) 100%)',
        'gold-sheen': 'linear-gradient(100deg, #C8932A 0%, #E2AE43 50%, #EBC56E 100%)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'spin-slower': 'spin 55s linear infinite',
        'spin-slower-rev': 'spin-rev 55s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'cell-divide': 'cell-divide 1.4s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'node-glow': 'node-glow 2.6s ease-in-out infinite',
        'stroke-flow': 'stroke-flow 2.2s linear infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200, 147, 42, 0.45)' },
          '50%': { boxShadow: '0 0 0 12px rgba(200, 147, 42, 0)' },
        },
        'spin-rev': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'cell-divide': {
          '0%': { transform: 'translateX(-14px) scale(0.9)' },
          '50%': { transform: 'translateX(0) scale(1.05)' },
          '100%': { transform: 'translateX(14px) scale(0.9)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'node-glow': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '1' },
        },
        'stroke-flow': {
          from: { strokeDashoffset: '0' },
          to: { strokeDashoffset: '-56' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
