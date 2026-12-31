// ─────────────────────────────────────────────────────────────
// استادان — هر استاد رنگ پرچم خودش را دارد
// ─────────────────────────────────────────────────────────────
import type { Tri } from './consult';

export interface Teacher {
  id: string;
  name: Tri;
  role: Tri;
  exp: string; // سال سابقه
  spec: Tri;
  flag: 'black' | 'red' | 'gold';
  initials: string;
}

export const TEACHERS: Teacher[] = [
  {
    id: 'hasan', initials: 'HS', flag: 'black', exp: '۱۲',
    name: { fa: 'حسن سنگ‌تراش', en: 'Hasan Sangtarash', de: 'Hasan Sangtarash' },
    role: { fa: 'بنیان‌گذار و استاد گرامر', en: 'Founder & Grammar Teacher', de: 'Gründer & Grammatiklehrer' },
    spec: { fa: 'گرامر A1 تا C1، ساختار جمله، آمادگی ÖSD', en: 'Grammar A1–C1, sentence structure, ÖSD prep', de: 'Grammatik A1–C1, Satzbau, ÖSD-Vorbereitung' },
  },
  {
    id: 'elnaz', initials: 'EM', flag: 'red', exp: '۹',
    name: { fa: 'الناز معاشر', en: 'Elnaz Moasher', de: 'Elnaz Moasher' },
    role: { fa: 'استاد مکالمه و Sprechen', en: 'Speaking & Conversation Teacher', de: 'Lehrerin für Sprechen & Konversation' },
    spec: { fa: 'مکالمه‌ی روزمره، تلفظ، مصاحبه‌ی ویزا', en: 'Everyday conversation, pronunciation, visa interviews', de: 'Alltagskonversation, Aussprache, Visum-Interviews' },
  },
  {
    id: 'mahdi', initials: 'MK', flag: 'gold', exp: '۷',
    name: { fa: 'مهدی کاظمی', en: 'Mahdi Kazemi', de: 'Mahdi Kazemi' },
    role: { fa: 'مشاور تحصیل و آزمون', en: 'Study & Exam Consultant', de: 'Studien- & Prüfungsberater' },
    spec: { fa: 'Uni-Assist، انگیزه‌نامه، نقشه‌ی راه پذیرش', en: 'Uni-Assist, motivation letters, admission roadmap', de: 'Uni-Assist, Motivationsschreiben, Zulassungsplan' },
  },
];
