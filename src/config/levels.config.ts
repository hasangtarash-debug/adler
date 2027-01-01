// ─────────────────────────────────────────────────────────────
// هفت دوره‌ی آکادمی ادلر — از A1 تا C1 (C1 در دو ترم)
// ─────────────────────────────────────────────────────────────
export type CefrId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type LevelId = CefrId;

/** ترتیب سطوح CEFR — برای گرامر، آزمون تعیین سطح و ÖSD */
export const CEFR_LEVELS: CefrId[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export type CourseId = 'A1' | 'A2' | 'B1' | 'B2-1' | 'B2-2' | 'C1-1' | 'C1-2';

export interface CourseDef {
  id: CourseId;
  cefr: CefrId;
  color: string;
  glow: string;
  monster: 'slime' | 'ogre' | 'troll' | 'armored' | 'dragon';
  monsterName: { fa: string; en: string; de: string };
  title: { fa: string; en: string; de: string };
  desc: { fa: string; en: string; de: string };
  duration: { fa: string; en: string; de: string };
  /** تعداد جلسات و مدت هر جلسه */
  sessions: number;
  minutes: number;
  /** شهریه به تومان */
  fee: number;
  books: { name: string; de: string; note: { fa: string; en: string; de: string } }[];
}

export const COURSES: CourseDef[] = [
  {
    id: 'A1', cefr: 'A1', color: '#B0784B', glow: '#F8DEB8', monster: 'slime',
    monsterName: { fa: 'لغزش‌زده‌ی الفبا', en: 'Slime of the Alphabet', de: 'Alphabet-Schleim' },
    title: { fa: 'A1 — نخستین گام', en: 'A1 — The First Step', de: 'A1 — Der erste Schritt' },
    desc: {
      fa: 'الفبا، تلفظ، فعل‌های بنیادین، حرف تعریف و جمله‌ی ساده. در پایان می‌توانید خودتان را معرفی کنید، ساعت بپرسید و یک گفت‌وگوی کوتاه روزمره را کامل بفهمید.',
      en: 'Alphabet, pronunciation, core verbs, articles and simple sentences. By the end you can introduce yourself, ask for the time and fully follow a short everyday conversation.',
      de: 'Alphabet, Aussprache, Basisverben, Artikel und einfache Sätze. Danach können Sie sich vorstellen, nach der Uhrzeit fragen und ein kurzes Alltagsgespräch verstehen.',
    },
    duration: { fa: '۶ هفته', en: '6 weeks', de: '6 Wochen' },
    sessions: 24, minutes: 90, fee: 10_000_000,
    books: [
      { name: 'Starten Wir! A1', de: 'Starten Wir! A1', note: { fa: 'کتاب اصلی دوره', en: 'Main course book', de: 'Kursbuch' } },
      { name: 'Grammatik aktiv A1–B1', de: 'Grammatik aktiv A1–B1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'A2', cefr: 'A2', color: '#C0562A', glow: '#E8A46B', monster: 'ogre',
    monsterName: { fa: 'دیو گذشته‌ی نقلی', en: 'Ogre of the Perfekt', de: 'Perfekt-Oger' },
    title: { fa: 'A2 — پایه‌ی قوی', en: 'A2 — A Solid Foundation', de: 'A2 — Ein starkes Fundament' },
    desc: {
      fa: 'گذشته‌ی نقلی، حالت‌های مفعولی و مضاف‌الیه، افعال جداشدنی و جملات مرکب با weil و dass. اینجا زبان از «جمله‌سازی» به «روایت کردن» می‌رسد.',
      en: 'Perfekt, accusative and dative, separable verbs and complex clauses with weil and dass. Here language moves from forming sentences to telling stories.',
      de: 'Perfekt, Akkusativ und Dativ, trennbare Verben und Nebensätze mit weil und dass. Hier wird aus Satzbau Erzählen.',
    },
    duration: { fa: '۸ هفته', en: '8 weeks', de: '8 Wochen' },
    sessions: 30, minutes: 90, fee: 10_000_000,
    books: [
      { name: 'Starten Wir! A2', de: 'Starten Wir! A2', note: { fa: 'کتاب اصلی دوره', en: 'Main course book', de: 'Kursbuch' } },
      { name: 'Grammatik aktiv A1–B1', de: 'Grammatik aktiv A1–B1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'B1', cefr: 'B1', color: '#9C8F7E', glow: '#D8CDBB', monster: 'troll',
    monsterName: { fa: 'ترول موصولی', en: 'Troll of the Relative Clauses', de: 'Relativsatz-Troll' },
    title: { fa: 'B1 — استقلال', en: 'B1 — Independence', de: 'B1 — Selbstständigkeit' },
    desc: {
      fa: 'Konjunktiv II، جملات موصولی، مجهول، افعال انعکاسی و ساختار zu + Infinitiv. سطح لازم برای ورود به دانشگاه‌های آلمان و بیشتر دوره‌های Ausbildung.',
      en: 'Konjunktiv II, relative clauses, passive, reflexive verbs and zu + infinitive. The level required for German universities and most Ausbildung positions.',
      de: 'Konjunktiv II, Relativsätze, Passiv, reflexive Verben und zu + Infinitiv. Das Niveau für deutsche Hochschulen und die meisten Ausbildungsplätze.',
    },
    duration: { fa: '۱۰ هفته', en: '10 weeks', de: '10 Wochen' },
    sessions: 30, minutes: 90, fee: 12_500_000,
    books: [
      { name: 'Starten Wir! B1', de: 'Starten Wir! B1', note: { fa: 'کتاب اصلی دوره', en: 'Main course book', de: 'Kursbuch' } },
      { name: 'Grammatik aktiv A1–B1', de: 'Grammatik aktiv A1–B1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'B2-1', cefr: 'B2', color: '#F3CE1B', glow: '#FCDFBE', monster: 'armored',
    monsterName: { fa: 'هیولای زره‌پوش', en: 'The Armored Beast', de: 'Die gepanzerte Bestie' },
    title: { fa: 'B2 — ترم اول (B2.1)', en: 'B2 — Term 1 (B2.1)', de: 'B2 — 1. Halbjahr (B2.1)' },
    desc: {
      fa: 'نیمه‌ی نخست B2: مجهول، Konjunktiv II، جملات موصولی پیشرفته و واژگان موضوعی (کار، محیط زیست، رسانه). آماده‌سازی تدریجی برای آزمون ÖSD ZB2.',
      en: 'First half of B2: passive, Konjunktiv II, advanced relative clauses and topic vocabulary (work, environment, media). Gradual preparation for ÖSD ZB2.',
      de: 'Erste Hälfte B2: Passiv, Konjunktiv II, fortgeschrittene Relativsätze und Themenwortschatz (Arbeit, Umwelt, Medien). Schrittweise Vorbereitung auf ÖSD ZB2.',
    },
    duration: { fa: '۸ هفته', en: '8 weeks', de: '8 Wochen' },
    sessions: 24, minutes: 90, fee: 8_000_000,
    books: [
      { name: 'Sicher! B2', de: 'Sicher! B2', note: { fa: 'کتاب اصلی دوره (نیمه‌ی اول)', en: 'Main course book (first half)', de: 'Kursbuch (erste Hälfte)' } },
      { name: 'Grammatik aktiv B2–C1', de: 'Grammatik aktiv B2–C1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'B2-2', cefr: 'B2', color: '#E0B413', glow: '#FCDFBE', monster: 'armored',
    monsterName: { fa: 'هیولای زره‌پوش', en: 'The Armored Beast', de: 'Die gepanzerte Bestie' },
    title: { fa: 'B2 — ترم دوم (B2.2)', en: 'B2 — Term 2 (B2.2)', de: 'B2 — 2. Halbjahr (B2.2)' },
    desc: {
      fa: 'نیمه‌ی دوم B2: اسم‌سازی، Konnektoren پیشرفته، سبک نوشتاری رسمی و شبیه‌سازی کامل ÖSD ZB2. کلید ورود به Uni-Assist و دانشگاه‌های آلمان.',
      en: 'Second half of B2: nominalisation, advanced connectors, formal writing style and full ÖSD ZB2 simulation. The key to Uni-Assist and German universities.',
      de: 'Zweite Hälfte B2: Nominalisierung, fortgeschrittene Konnektoren, formeller Schreibstil und vollständige ÖSD-ZB2-Simulation. Der Schlüssel zu Uni-Assist und deutschen Hochschulen.',
    },
    duration: { fa: '۸ هفته', en: '8 weeks', de: '8 Wochen' },
    sessions: 24, minutes: 90, fee: 8_000_000,
    books: [
      { name: 'Sicher! B2', de: 'Sicher! B2', note: { fa: 'کتاب اصلی دوره (نیمه‌ی دوم)', en: 'Main course book (second half)', de: 'Kursbuch (zweite Hälfte)' } },
      { name: 'Grammatik aktiv B2–C1', de: 'Grammatik aktiv B2–C1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'C1-1', cefr: 'C1', color: '#D22E15', glow: '#F08A6B', monster: 'dragon',
    monsterName: { fa: 'اژدهای Konjunktiv I', en: 'Dragon of Konjunktiv I', de: 'Konjunktiv-I-Drache' },
    title: { fa: 'C1 — ترم اول (C1.1)', en: 'C1 — Term 1 (C1.1)', de: 'C1 — 1. Halbjahr (C1.1)' },
    desc: {
      fa: 'نیمه‌ی نخست C1: گفتار غیرمستقیم، Nominalstil در برابر Verbalstil و ساختارهای چندلایه. تمرکز روی نوشتار و گفتار آکادمیک و حرفه‌ای.',
      en: 'First half of C1: indirect speech, nominal vs. verbal style and multi-layered structures. Focus on academic and professional writing and speaking.',
      de: 'Erste Hälfte C1: indirekte Rede, Nominal- versus Verbalstil und mehrschichtige Strukturen. Fokus auf akademisches und berufliches Schreiben und Sprechen.',
    },
    duration: { fa: '۱۰ هفته', en: '10 weeks', de: '10 Wochen' },
    sessions: 24, minutes: 90, fee: 10_000_000,
    books: [
      { name: 'Sicher! C1', de: 'Sicher! C1', note: { fa: 'کتاب اصلی دوره (نیمه‌ی اول)', en: 'Main course book (first half)', de: 'Kursbuch (erste Hälfte)' } },
      { name: 'Grammatik aktiv B2–C1', de: 'Grammatik aktiv B2–C1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
  {
    id: 'C1-2', cefr: 'C1', color: '#B8230E', glow: '#F08A6B', monster: 'dragon',
    monsterName: { fa: 'اژدهای Konjunktiv I', en: 'Dragon of Konjunktiv I', de: 'Konjunktiv-I-Drache' },
    title: { fa: 'C1 — ترم دوم (C1.2)', en: 'C1 — Term 2 (C1.2)', de: 'C1 — 2. Halbjahr (C1.2)' },
    desc: {
      fa: 'نیمه‌ی دوم C1: کالوکیشن‌ها، متن‌های تخصصی، سبک‌های نگارشی و شبیه‌سازی کامل ÖSD ZC1. اینجا شما دیگر زبان‌آموز نیستید؛ کاربرِ زبان هستید.',
      en: 'Second half of C1: collocations, specialised texts, writing registers and full ÖSD ZC1 simulation. Here you are no longer a learner; you are a user of the language.',
      de: 'Zweite Hälfte C1: Kollokationen, Fachtexte, Schreibregister und vollständige ÖSD-ZC1-Simulation. Hier sind Sie kein Lernender mehr, sondern ein Sprachbenutzer.',
    },
    duration: { fa: '۱۰ هفته', en: '10 weeks', de: '10 Wochen' },
    sessions: 24, minutes: 90, fee: 10_000_000,
    books: [
      { name: 'Sicher! C1', de: 'Sicher! C1', note: { fa: 'کتاب اصلی دوره (نیمه‌ی دوم)', en: 'Main course book (second half)', de: 'Kursbuch (zweite Hälfte)' } },
      { name: 'Grammatik aktiv B2–C1', de: 'Grammatik aktiv B2–C1', note: { fa: 'تمرین گرامر', en: 'Grammar practice', de: 'Grammatiktraining' } },
    ],
  },
];

export const courseById = (id: string): CourseDef | undefined => COURSES.find((c) => c.id === id);

/** سطح CEFR → دوره‌ی پیشنهادی برای ثبت‌نام */
export const courseForCefr: Record<CefrId, CourseId> = {
  A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2-1', C1: 'C1-1',
};

/** گروه‌های پنج‌گانه‌ی برج‌ها برای نمایش کارت‌ها */
export const TOWERS: { cefr: CefrId; color: string; glow: string; titles: CourseId[] }[] = [
  { cefr: 'A1', color: '#B0784B', glow: '#F8DEB8', titles: ['A1'] },
  { cefr: 'A2', color: '#C0562A', glow: '#E8A46B', titles: ['A2'] },
  { cefr: 'B1', color: '#9C8F7E', glow: '#D8CDBB', titles: ['B1'] },
  { cefr: 'B2', color: '#F3CE1B', glow: '#FCDFBE', titles: ['B2-1', 'B2-2'] },
  { cefr: 'C1', color: '#D22E15', glow: '#F08A6B', titles: ['C1-1', 'C1-2'] },
];
