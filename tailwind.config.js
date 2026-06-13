/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Al Mumtaz brand
        graphite: {
          DEFAULT: '#2A2D2F',
          50: '#f4f5f5',
          100: '#e6e7e8',
          200: '#c9cbcc',
          300: '#a3a6a8',
          400: '#6f7274',
          600: '#3a3e40',
          700: '#2A2D2F',
          800: '#212325',
          900: '#16181A',
        },
        ink: '#16181A',
        brand: {
          DEFAULT: '#1AA84A',
          50: '#eafaf0',
          100: '#cdf1da',
          200: '#9fe4b9',
          500: '#1AA84A',
          600: '#15893C',
          700: '#11702f',
        },
        cream: '#F4F2ED',
        slate: {
          DEFAULT: '#6B7280',
          muted: '#6B7280',
        },
        // Semantic
        pending: '#D9870B',
        approved: '#1AA84A',
        rejected: '#C0392B',
        // Back-compat aliases so retained consultant sections adopt the new
        // palette automatically: navy -> graphite (dark), gold -> brand (green).
        navy: {
          DEFAULT: '#2A2D2F',
          50: '#f4f5f5',
          100: '#e6e7e8',
          400: '#a3a6a8',
          600: '#3a3e40',
          700: '#2A2D2F',
          800: '#212325',
          900: '#16181A',
        },
        gold: {
          DEFAULT: '#1AA84A',
          light: '#9fe4b9',
          dark: '#15893C',
        },
        brandred: '#C0392B',
      },
      fontFamily: {
        display: ['"Clash Display"', 'Sora', 'system-ui', 'sans-serif'],
        sans: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontVariantNumeric: ['tabular-nums'],
      boxShadow: {
        soft: '0 1px 2px rgba(22,24,26,0.04), 0 4px 16px rgba(22,24,26,0.06)',
        card: '0 1px 3px rgba(22,24,26,0.05), 0 12px 32px rgba(22,24,26,0.06)',
        lift: '0 8px 24px rgba(22,24,26,0.10), 0 2px 6px rgba(22,24,26,0.06)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1rem',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
      },
    },
  },
  plugins: [],
}
