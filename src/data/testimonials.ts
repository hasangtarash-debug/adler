// ─────────────────────────────────────────────────────────────
// روایت دانشجوها — نقل‌قول‌های سه‌زبانه
// ─────────────────────────────────────────────────────────────
import type { Tri } from './consult';

export interface Testimonial {
  id: string;
  name: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  city: Tri;
  text: Tri;
  flag: 'black' | 'red' | 'gold';
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1', name: 'سارا ر.', level: 'B2', flag: 'red',
    city: { fa: 'مونیخ — دانشجوی TU München', en: 'Munich — student at TU München', de: 'München — Studentin an der TU München' },
    text: {
      fa: 'پارسال از سطح A1 شروع کردم و هفته‌ای سه جلسه می‌آمدم. بعد از یک سال و نیم برای ÖSD ZB2 امتحان دادم و قبول شدم؛ حالا در مونیخ مهندسی می‌خوانم و هنوز هم در کلاس‌های مکالمه‌ی آکادمی شرکت می‌کنم.',
      en: 'I started at A1 last year, three sessions a week. Eighteen months later I passed ÖSD ZB2 and I now study engineering in Munich — and I still join the academy’s conversation classes.',
      de: 'Ich habe letztes Jahr mit A1 begonnen, dreimal pro Woche. Anderthalb Jahre später habe ich ÖSD ZB2 bestanden und studiere jetzt Maschinenbau in München — die Konversationskurse besuche ich immer noch.',
    },
  },
  {
    id: 't2', name: 'امیرحسین ک.', level: 'B1', flag: 'gold',
    city: { fa: 'آخن — Ausbildung برق', en: 'Aachen — electrical Ausbildung', de: 'Aachen — Ausbildung Elektronik' },
    text: {
      fa: 'تست تعیین سطح دقیقاً گفت از A2 شروع کنم. مسیر پیشنهادی را رفتم و برای مصاحبه‌ی Ausbildung با اعتمادبه‌نفس صحبت کردم.',
      en: 'The placement test told me exactly where to start: A2. I followed the suggested path and spoke confidently in my Ausbildung interview.',
      de: 'Der Einstufungstest sagte mir genau: Start bei A2. Ich folgte dem vorgeschlagenen Weg und sprach im Ausbildungsinterview selbstsicher.',
    },
  },
  {
    id: 't3', name: 'نگار م.', level: 'C1', flag: 'black',
    city: { fa: 'هایدلبرگ — کارشناسی ارشد', en: 'Heidelberg — master’s student', de: 'Heidelberg — Masterstudentin' },
    text: {
      fa: 'بخش ÖSD دقیقاً همان چیزی بود که برای ZC1 کم داشتم؛ معیارهای نوشتن و تمرین زمان‌دار، نمره‌ی نوشتارم را بالا برد.',
      en: 'The ÖSD section was exactly what I lacked for ZC1; the writing criteria and timed drills lifted my writing score.',
      de: 'Der ÖSD-Bereich war genau das, was mir für ZC1 fehlte; Schreibkriterien und Zeitübungen haben meine Schreibnote gehoben.',
    },
  },
];
