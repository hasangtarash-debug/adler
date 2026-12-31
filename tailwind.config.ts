import type { Config } from 'tailwindcss';

/**
 * پالت ادلر — برگرفته از دو منبع:
 *  ۱) پرچم آلمان: مشکی #1D1D1B، سرخ #D22E15، طلایی #F3CE1B
 *  ۲) نگاره‌ی سینمایی (شوالیه و قلعه): کرم #F8DEB8، برنز #B0784B،
 *     عنبر #C7A079، قهوه‌ای سوخته #5C382A، سرخِ خون #9A1A10
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1D1D1B', deep: '#0E0D0C', soft: '#2A2724', 950: '#0A0908' },
        flag: { red: '#D22E15', deep: '#9A1A10', blood: '#6B0204' },
        gold: { DEFAULT: '#F3CE1B', light: '#FCDFBE', pale: '#F8DEB8', dark: '#B98A12', 400: '#F6D84A', 500: '#F3CE1B' },
        bronze: { DEFAULT: '#B0784B', light: '#C7A079', dark: '#8D440D' },
        umber: { DEFAULT: '#5C382A', deep: '#452F25', night: '#2F150F' },
        parchment: '#F6E7CF',
        primary: { DEFAULT: '#D22E15', soft: '#F3CE1B', deep: '#9A1A10' },
        accent: '#F3CE1B',
        water: '#C7A079',
        abyss: '#141210',
        stone: { DEFAULT: '#58453B', dark: '#2A1E18' },
        fire: '#D22E15',
        moss: '#6B7A3A',
      },
      fontFamily: {
        fa: ['Iranian Sans', 'Vazirmatn', 'Tahoma', 'sans-serif'],
        latin: ['Inter', 'system-ui', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(243,206,27,.28)',
        ember: '0 0 60px rgba(210,46,21,.35)',
        glass: 'inset 0 1px 0 rgba(255,255,255,.10), 0 24px 70px rgba(0,0,0,.55)',
        plate: '0 1px 0 rgba(248,222,184,.14) inset, 0 18px 40px -18px rgba(0,0,0,.8)',
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg,#8D440D 0%,#F3CE1B 38%,#FCDFBE 55%,#B98A12 78%,#8D440D 100%)',
        'blood-grad': 'linear-gradient(135deg,#2F150F 0%,#6B0204 45%,#D22E15 100%)',
        'dusk': 'linear-gradient(180deg,#0E0D0C 0%,#2F150F 38%,#5C382A 68%,#C7A079 88%,#FCDFBE 100%)',
        'sepia': 'linear-gradient(180deg,#1D1D1B 0%,#452F25 50%,#8D440D 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")",
      },
      letterSpacing: { widest2: '.28em' },
      transitionTimingFunction: { silk: 'cubic-bezier(.16,1,.3,1)' },
    },
  },
  plugins: [],
} satisfies Config;
