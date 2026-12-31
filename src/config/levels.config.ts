// ─────────────────────────────────────────────────────────────
// پنج برج قلعه = پنج سطح CEFR. هر سطح رنگ، نشان و غول خودش را دارد.
// ─────────────────────────────────────────────────────────────
export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface LevelDef {
  id: LevelId;
  tower: string;
  color: string;
  glow: string;
  monster: 'slime' | 'ogre' | 'troll' | 'armored' | 'dragon';
  monsterName: { fa: string; en: string; de: string };
  title: { fa: string; en: string; de: string };
  desc: { fa: string; en: string; de: string };
  duration: string;
  position: [number, number, number];
  /** شماره‌ی درگاه در سالن اصلی (۰..۴) */
  portal: number;
}

export const LEVELS: LevelDef[] = [
  {
    id: 'A1', tower: 'برج آب', color: '#B0784B', glow: '#F8DEB8', monster: 'slime',
    monsterName: { fa: 'لغزش‌زده‌ی الفبا', en: 'Slime of the Alphabet', de: 'Alphabet-Schleim' },
    title: { fa: 'پایه — نخستین گام', en: 'Foundation — The First Step', de: 'Grundlagen — Der erste Schritt' },
    desc: {
      fa: 'الفبا، تلفظ، فعل‌های بنیادین، حرف تعریف و جمله‌ی ساده. در پایان این برج می‌توانید خودتان را معرفی کنید، ساعت بپرسید و یک گفت‌وگوی کوتاه روزمره را کامل بفهمید.',
      en: 'Alphabet, pronunciation, core verbs, articles and simple sentences. By the end you can introduce yourself, ask for the time and fully follow a short everyday conversation.',
      de: 'Alphabet, Aussprache, Basisverben, Artikel und einfache Sätze. Danach können Sie sich vorstellen, nach der Uhrzeit fragen und ein kurzes Alltagsgespräch verstehen.',
    },
    duration: '۶ هفته', position: [-13, 0, -8], portal: 0,
  },
  {
    id: 'A2', tower: 'برج مس', color: '#C0562A', glow: '#E8A46B', monster: 'ogre',
    monsterName: { fa: 'دیو گذشته‌ی نقلی', en: 'Ogre of the Perfekt', de: 'Perfekt-Oger' },
    title: { fa: 'پایه‌ی قوی', en: 'A Solid Foundation', de: 'Ein starkes Fundament' },
    desc: {
      fa: 'گذشته‌ی نقلی، حالت‌های مفعولی و مضاف‌الیه، افعال جداشدنی و جملات مرکب با weil و dass. اینجا زبان از «جمله‌سازی» به «روایت کردن» می‌رسد.',
      en: 'Perfekt, accusative and dative, separable verbs and complex clauses with weil and dass. Here language moves from forming sentences to telling stories.',
      de: 'Perfekt, Akkusativ und Dativ, trennbare Verben und Nebensätze mit weil und dass. Hier wird aus Satzbau Erzählen.',
    },
    duration: '۸ هفته', position: [-7, 0, -10], portal: 1,
  },
  {
    id: 'B1', tower: 'برج آهن', color: '#9C8F7E', glow: '#D8CDBB', monster: 'troll',
    monsterName: { fa: 'ترول موصولی', en: 'Troll of the Relative Clauses', de: 'Relativsatz-Troll' },
    title: { fa: 'متوسط — استقلال', en: 'Intermediate — Independence', de: 'Mittelstufe — Selbstständigkeit' },
    desc: {
      fa: 'Konjunktiv II، جملات موصولی، مجهول، افعال انعکاسی و ساختار zu + Infinitiv. سطح لازم برای ورود به دانشگاه‌های آلمان و بیشتر دوره‌های Ausbildungsplatz.',
      en: 'Konjunktiv II, relative clauses, passive, reflexive verbs and zu + infinitive. The level required for German universities and most Ausbildung positions.',
      de: 'Konjunktiv II, Relativsätze, Passiv, reflexive Verben und zu + Infinitiv. Das Niveau für deutsche Hochschulen und die meisten Ausbildungsplätze.',
    },
    duration: '۱۰ هفته', position: [7, 0, -10], portal: 2,
  },
  {
    id: 'B2', tower: 'برج طلا', color: '#F3CE1B', glow: '#FCDFBE', monster: 'armored',
    monsterName: { fa: 'هیولای زره‌پوش', en: 'The Armored Beast', de: 'Die gepanzerte Bestie' },
    title: { fa: 'پیشرفته — تسلط آکادمیک', en: 'Advanced — Academic Command', de: 'Fortgeschritten — Akademische Sicherheit' },
    desc: {
      fa: 'مجهول در همه‌ی زمان‌ها، Konjunktiv II کامل، اسم‌سازی، Konnektoren پیشرفته و سبک نوشتاری رسمی. کلید ورود به Uni-Assist و آزمون‌های B2 مانند ÖSD ZB2.',
      en: 'Passive in all tenses, perfect Konjunktiv II, nominalisation, advanced connectors and formal writing. The key to Uni-Assist and B2 exams such as ÖSD ZB2.',
      de: 'Passiv in allen Zeiten, vollständiger Konjunktiv II, Nominalisierung, fortgeschrittene Konnektoren und formeller Stil. Der Schlüssel zu Uni-Assist und Prüfungen wie ÖSD ZB2.',
    },
    duration: '۱۰ هفته', position: [13, 0, -8], portal: 3,
  },
  {
    id: 'C1', tower: 'برج اژدها', color: '#D22E15', glow: '#F08A6B', monster: 'dragon',
    monsterName: { fa: 'اژدهای Konjunktiv I', en: 'Dragon of Konjunktiv I', de: 'Konjunktiv-I-Drache' },
    title: { fa: 'تسلط — قله‌ی قلعه', en: 'Mastery — The Summit', de: 'Meisterschaft — Der Gipfel' },
    desc: {
      fa: 'گفتار غیرمستقیم، Nominalstil در برابر Verbalstil، ساختارهای چندلایه، کالوکیشن‌ها و شبیه‌سازی کامل ÖSD ZC1. اینجا شما دیگر زبان‌آموز نیستید؛ کاربرِ زبان هستید.',
      en: 'Indirect speech, nominal vs. verbal style, multi-layered structures, collocations and full ÖSD ZC1 simulation. Here you are no longer a learner; you are a user of the language.',
      de: 'Indirekte Rede, Nominal- versus Verbalstil, mehrschichtige Strukturen, Kollokationen und die vollständige ÖSD-ZC1-Simulation. Hier sind Sie kein Lernender mehr, sondern ein Sprachbenutzer.',
    },
    duration: '۱۲ هفته', position: [19, 0, -3], portal: 4,
  },
];

export const levelById = (id: LevelId) => LEVELS.find((l) => l.id === id)!;
