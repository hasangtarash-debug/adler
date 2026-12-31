// ─────────────────────────────────────────────────────────────
// یادداشت‌های یادگیری — مقاله‌های کوتاه سه‌زبانه
// ─────────────────────────────────────────────────────────────
import type { Tri } from './consult';

export interface BlogPost {
  id: string;
  tag: Tri;
  date: string;
  minutes: number;
  title: Tri;
  excerpt: Tri;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'der-die-das', date: '2026-02-10', minutes: 4,
    tag: { fa: 'گرامر', en: 'Grammar', de: 'Grammatik' },
    title: { fa: 'چرا der، die، das این‌قدر مهم است؟', en: 'Why der, die, das matters so much', de: 'Warum der, die, das so wichtig ist' },
    excerpt: {
      fa: 'حرف تعریف فقط یک کلمه‌ی کوچک نیست؛ کلید حالت‌های مفعولی و مضاف‌الیه و ساختار جمله است. سه راه ساده برای یاد گرفتنش با هم می‌آوریم.',
      en: 'The article is not just a small word; it is the key to case and sentence structure. Here are three simple ways to learn it together.',
      de: 'Der Artikel ist kein kleines Wort; er ist der Schlüssel zu Kasus und Satzbau. Drei einfache Wege, ihn mitzulernen.',
    },
  },
  {
    id: 'osd-speaking', date: '2026-01-28', minutes: 5,
    tag: { fa: 'آزمون', en: 'Exam', de: 'Prüfung' },
    title: { fa: 'سه دقیقه‌ی اول Sprechen را چگونه بگذرانیم؟', en: 'How to handle the first three minutes of Sprechen', de: 'Die ersten drei Minuten im Sprechen meistern' },
    excerpt: {
      fa: 'آزمون‌دهنده در سه دقیقه‌ی اول تصمیم می‌گیرد چه انتظاری از شما داشته باشد. با یک ساختار ساده، معرفی خودتان را حرفه‌ای کنید.',
      en: 'In the first three minutes the examiner decides what to expect from you. Use a simple structure to make your self-introduction professional.',
      de: 'In den ersten drei Minuten entscheidet die Prüferin, was sie von Ihnen erwartet. Mit einer einfachen Struktur stellen Sie sich professionell vor.',
    },
  },
  {
    id: 'study-route', date: '2026-01-12', minutes: 6,
    tag: { fa: 'تحصیل', en: 'Study', de: 'Studium' },
    title: { fa: 'Uni-Assist: پوشه‌ی مدارک بدون اشتباه', en: 'Uni-Assist: the document folder, done right', de: 'Uni-Assist: die Unterlagenmappe ohne Fehler' },
    excerpt: {
      fa: 'بیشتر ردشدن‌ها به‌خاطر زبان نیست؛ به‌خاطر یک مدرک ناقص یا ترجمه‌ی بدون تأیید است. چک‌لیست کامل پوشه‌ی ارسال را مرور می‌کنیم.',
      en: 'Most rejections are not about language; they come from a missing document or an uncertified translation. We go through the complete submission checklist.',
      de: 'Die meisten Ablehnungen liegen nicht an der Sprache, sondern an fehlenden Unterlagen oder unbeglaubigten Übersetzungen. Wir gehen die vollständige Checkliste durch.',
    },
  },
];
