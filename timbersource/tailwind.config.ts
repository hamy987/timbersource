import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm neutrals and wood tones
        parchment: {
          50:  '#FDFCF8',
          100: '#FAF7F0',
          200: '#F4EEE0',
          300: '#EAE0CC',
          DEFAULT: '#F4EEE0',
        },
        timber: {
          50:  '#FAF3E8',
          100: '#F2E2C4',
          200: '#DEB987',
          300: '#C8924A',
          400: '#B5722A',
          500: '#9A5E1E',
          600: '#7D4A14',
          700: '#60380E',
          800: '#44270A',
          900: '#2A1705',
          DEFAULT: '#B5722A',
        },
        forest: {
          50:  '#EEF4EE',
          100: '#D4E5D5',
          200: '#A8C9A9',
          300: '#74A876',
          400: '#4A8A4C',
          500: '#2C6E2E',
          600: '#1E5420',
          700: '#143D15',
          800: '#0D280E',
          900: '#071508',
          DEFAULT: '#2C6E2E',
        },
        bark: {
          50:  '#F5F0EB',
          100: '#E8DDD1',
          200: '#CEBBAA',
          300: '#B09882',
          400: '#927560',
          500: '#745444',
          600: '#5A3E31',
          700: '#422C22',
          800: '#2C1C16',
          900: '#180E0B',
          DEFAULT: '#5A3E31',
        },
        charcoal: '#1C1810',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'warm-sm': '0 1px 3px 0 rgba(90, 62, 49, 0.08), 0 1px 2px -1px rgba(90, 62, 49, 0.06)',
        'warm':    '0 4px 6px -1px rgba(90, 62, 49, 0.08), 0 2px 4px -2px rgba(90, 62, 49, 0.06)',
        'warm-md': '0 10px 15px -3px rgba(90, 62, 49, 0.08), 0 4px 6px -4px rgba(90, 62, 49, 0.06)',
        'warm-lg': '0 20px 25px -5px rgba(90, 62, 49, 0.08), 0 8px 10px -6px rgba(90, 62, 49, 0.05)',
        'warm-xl': '0 25px 50px -12px rgba(90, 62, 49, 0.18)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-in': 'slideIn 0.35s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
