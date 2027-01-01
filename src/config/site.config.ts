// ─────────────────────────────────────────────────────────────
// اطلاعات پایه‌ی سایت — تنها منبع حقیقت (Single Source of Truth)
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name: 'Adler',
  nameFa: 'ادلر',
  sloganFa: 'سفر از دروازه تا قله — تسلط بر زبان آلمانی',
  sloganEn: 'From the gate to the summit — conquer the German language',
  sloganDe: 'Vom Tor bis zum Gipfel — erobere die deutsche Sprache',
  phones: [
    { label: 'حسن سنگ‌تراش', labelEn: 'Hasan Sangtarash', labelDe: 'Hasan Sangtarash', number: '09100051006' },
    { label: 'الناز معاشر', labelEn: 'Elnaz Moasher', labelDe: 'Elnaz Moasher', number: '09904463001' },
  ],
  whatsapp: ['989100051006', '989904463001'],
  email: 'hasangtarash@gmail.com',
  instagram: '', // خالی → در UI مخفی می‌شود
  address: 'تهران — آنلاین سراسر ایران و جهان',
  addressEn: 'Tehran — online across Iran and the world',
  addressDe: 'Teheran — online weltweit und im Iran',
  telegram: '',
  url: 'https://hasangtarash-debug.github.io/adler/',
} as const;

export const telHref = (n: string) => `tel:+98${n.replace(/^0/, '')}`;
export const waHref = (wa: string, text?: string) =>
  `https://wa.me/${wa}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
