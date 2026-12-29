import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#D4AF37', light: '#F4E5A1', dark: '#8B6F1A' },
        eagle: { DEFAULT: '#6B4423', dark: '#3D2412' },
        primary: { DEFAULT: '#5B21B6', soft: '#8B5CF6' },
        accent: '#DB2777',
        water: '#06B6D4',
        abyss: '#0F172A',
        stone: { DEFAULT: '#4B5563', dark: '#1F2937' },
        fire: '#F97316',
        moss: '#4D7C0F',
      },
      fontFamily: {
        fa: ['Vazirmatn', 'Tahoma', 'sans-serif'],
        latin: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(212,175,55,.35)',
        glass: 'inset 0 1px 0 rgba(255,255,255,.12), 0 20px 60px rgba(0,0,0,.45)',
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg,#8B6F1A 0%,#F4E5A1 35%,#D4AF37 60%,#8B6F1A 100%)',
        'dusk': 'linear-gradient(180deg,#0b1026 0%,#3b1d4e 45%,#b4532a 80%,#f0a35e 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
