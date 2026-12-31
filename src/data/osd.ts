// ─────────────────────────────────────────────────────────────
// داده‌های آزمون ÖSD: ساختار آزمون، وظایف، نمونه‌سؤال‌ها و منابع.
// ─────────────────────────────────────────────────────────────
import type { LevelId } from '../config/levels.config';

export interface ExamLevelInfo {
  id: LevelId;
  exam: string;
  cefr: string;
  duration: string;
  use: { fa: string; en: string; de: string };
}

export const OSD_LEVELS: ExamLevelInfo[] = [
  { id: 'A1', exam: 'ÖSD A1', cefr: 'A1', duration: '۶۵ دقیقه', use: { fa: 'برای شروع و اثبات آشنایی مقدماتی با زبان؛ در برخی ویزاهای خانوادگی.', en: 'For a first proof of basic language ability; required for some family visas.', de: 'Als erster Nachweis einfacher Sprachkenntnisse; für manche Familienvisa.' } },
  { id: 'A2', exam: 'ÖSD A2', cefr: 'A2', duration: '۸۰ دقیقه', use: { fa: 'برای کارهای ساده و دوره‌های زبان؛ آستانه‌ی ورود به Ausbildung بعضی رشته‌ها.', en: 'For simple jobs and language courses; entry for some Ausbildung fields.', de: 'Für einfache Berufe und Sprachkurse; Einstieg in einige Ausbildungen.' } },
  { id: 'B1', exam: 'ÖSD ZB1', cefr: 'B1', duration: '۱۰۰ دقیقه', use: { fa: 'شرط ورود به دوره‌های پیش‌دانشگاهی، Ausbildung و برخی رشته‌های دانشگاهی در اتریش.', en: 'Required for Studienkolleg, Ausbildung and some university programmes in Austria.', de: 'Voraussetzung für Studienkolleg, Ausbildung und einige Studiengänge in Österreich.' } },
  { id: 'B2', exam: 'ÖSD ZB2', cefr: 'B2', duration: '۱۱۰ دقیقه', use: { fa: 'مدرک پذیرش دانشگاه‌های آلمان و اتریش بدون دوره‌ی زبان؛ مبنای دفاتر مهاجرت.', en: 'Accepted by German and Austrian universities without a language course; basis for immigration offices.', de: 'Von deutschen und österreichischen Hochschulen ohne Sprachkurs anerkannt; Grundlage für Ausländerbehörden.' } },
  { id: 'C1', exam: 'ÖSD ZC1', cefr: 'C1', duration: '۱۲۵ دقیقه', use: { fa: 'برای رشته‌های پزشکی، حقوق، روانشناسی و مشاغل بالینی؛ بالاترین مدرک پرکاربرد.', en: 'For medicine, law, psychology and clinical professions; the highest widely needed certificate.', de: 'Für Medizin, Jura, Psychologie und klinische Berufe; der höchste geforderte Nachweis.' } },
];

export interface ExamTask {
  id: string;
  part: 'lesen' | 'hören' | 'schreiben' | 'sprechen';
  title: { fa: string; en: string; de: string };
  detail: { fa: string; en: string; de: string };
  /** نکته‌ی زمان‌بندی */
  time: string;
}

export const OSD_TASKS: ExamTask[] = [
  { id: 't-lesen-1', part: 'lesen', title: { fa: 'درک مطلب — متن روزمره', en: 'Reading — everyday text', de: 'Lesen — Alltagstext' }, detail: { fa: 'سه متن کوتاه از آگهی، ایمیل یا اطلاعیه؛ پرسش‌های چندگزینه‌ای و تطبیق.', en: 'Three short texts from ads, emails or notices; multiple choice and matching.', de: 'Drei kurze Texte aus Anzeigen, E-Mails oder Aushängen; Multiple Choice und Zuordnung.' }, time: '۲۰ دقیقه' },
  { id: 't-lesen-2', part: 'lesen', title: { fa: 'درک مطلب — متن رسمی', en: 'Reading — formal text', de: 'Lesen — formeller Text' }, detail: { fa: 'یک متن بلندتر رسمی با جای خالی؛ باید ساختار و واژگان را بازسازی کنید.', en: 'One longer formal text with gaps; you reconstruct structure and vocabulary.', de: 'Ein längerer formeller Text mit Lücken; Struktur und Wortschatz werden rekonstruiert.' }, time: '۱۵ دقیقه' },
  { id: 't-horen-1', part: 'hören', title: { fa: 'شنیداری — مکالمه‌های کوتاه', en: 'Listening — short dialogues', de: 'Hören — kurze Dialoge' }, detail: { fa: 'چند مکالمه‌ی کوتاه در موقعیت‌های روزمره؛ هر کدام یک بار یا دو بار پخش می‌شود.', en: 'Several short everyday dialogues; each is played once or twice.', de: 'Mehrere kurze Alltagsdialoge; jeder wird einmal oder zweimal gehört.' }, time: '۱۰ دقیقه' },
  { id: 't-horen-2', part: 'hören', title: { fa: 'شنیداری — گفت‌وگوی بلند', en: 'Listening — long conversation', de: 'Hören — langes Gespräch' }, detail: { fa: 'یک مصاحبه یا گزارش رادیویی با چند پرسش؛ نکات اصلی و جزئیات را می‌خواهد.', en: 'An interview or radio report with several questions; main ideas and details.', de: 'Ein Interview oder Radiobeitrag mit mehreren Fragen; Hauptaussagen und Details.' }, time: '۲۰ دقیقه' },
  { id: 't-schreiben-1', part: 'schreiben', title: { fa: 'نوشتار — نامه یا ایمیل', en: 'Writing — letter or email', de: 'Schreiben — Brief oder E-Mail' }, detail: { fa: 'یک نامه‌ی رسمی یا غیررسمی حدود ۸۰–۱۲۰ کلمه با سه نکته‌ی داده‌شده.', en: 'A formal or informal letter of about 80–120 words with three given points.', de: 'Ein formeller oder informeller Brief mit rund 80–120 Wörtern und drei Inhaltspunkten.' }, time: '۳۰ دقیقه' },
  { id: 't-schreiben-2', part: 'schreiben', title: { fa: 'نوشتار — متن استدلالی', en: 'Writing — argumentative text', de: 'Schreiben — argumentativer Text' }, detail: { fa: 'نظر خود را درباره‌ی یک موضوع روز بنویسید: موافق/مخالف، با دلیل و مثال.', en: 'Write your opinion on a current topic: for/against, with reasons and examples.', de: 'Schreiben Sie Ihre Meinung zu einem aktuellen Thema: dafür/dagegen, mit Gründen und Beispielen.' }, time: '۳۰ دقیقه' },
  { id: 't-sprechen-1', part: 'sprechen', title: { fa: 'گفتار — معرفی خود', en: 'Speaking — introducing yourself', de: 'Sprechen — Sich vorstellen' }, detail: { fa: 'دو دقیقه درباره‌ی خودتان، شغل، هدف و علاقه‌ها صحبت کنید.', en: 'Talk for two minutes about yourself, work, goals and interests.', de: 'Sprechen Sie zwei Minuten über sich, Beruf, Ziele und Interessen.' }, time: '۵ دقیقه' },
  { id: 't-sprechen-2', part: 'sprechen', title: { fa: 'گفتار — توصیف تصویر و تصمیم', en: 'Speaking — picture and decision', de: 'Sprechen — Bild und Entscheidung' }, detail: { fa: 'یک تصویر را توصیف کنید و بعد از میان دو گزینه یکی را انتخاب و توجیه کنید.', en: 'Describe a picture, then choose one of two options and justify it.', de: 'Beschreiben Sie ein Bild und entscheiden Sie sich danach für eine von zwei Optionen.' }, time: '۱۰ دقیقه' },
];

export const OSD_WRITING_CRITERIA: { title: { fa: string; en: string; de: string }; desc: { fa: string; en: string; de: string }; weight: number }[] = [
  { title: { fa: 'انجام وظیفه', en: 'Task achievement', de: 'Aufgabenerfüllung' }, desc: { fa: 'آیا همه‌ی نکته‌ها پوشش داده شده‌اند؟', en: 'Are all content points covered?', de: 'Sind alle Inhaltspunkte bearbeitet?' }, weight: 0.4 },
  { title: { fa: 'انسجام', en: 'Coherence', de: 'Kohärenz' }, desc: { fa: 'آیا جمله‌ها به هم وصل‌اند و متن سیر منطقی دارد؟', en: 'Are sentences linked and does the text follow a logical flow?', de: 'Sind die Sätze verknüpft und folgt der Text einem logischen Verlauf?' }, weight: 0.2 },
  { title: { fa: 'واژگان', en: 'Vocabulary', de: 'Wortschatz' }, desc: { fa: 'تنوع و دقت واژه‌ها؛ استفاده از کالوکیشن‌ها.', en: 'Range and accuracy of words; use of collocations.', de: 'Reichtum und Genauigkeit; Einsatz von Kollokationen.' }, weight: 0.2 },
  { title: { fa: 'ساختار', en: 'Structures', de: 'Strukturen' }, desc: { fa: 'دستور و تنوع ساختارهای جمله‌ای.', en: 'Grammar and variety of sentence structures.', de: 'Grammatik und Vielfalt der Satzstrukturen.' }, weight: 0.2 },
];

export const OSD_SAMPLE_TOPICS: { fa: string; en: string; de: string }[] = [
  { fa: 'زندگی در شهر بزرگ یا شهر کوچک؟', en: 'Big city or small town?', de: 'Großstadt oder Kleinstadt?' },
  { fa: 'کار از خانه: خوب است یا بد؟', en: 'Working from home: good or bad?', de: 'Homeoffice: gut oder schlecht?' },
  { fa: 'اینترنت و یادگیری زبان', en: 'The internet and language learning', de: 'Internet und Sprachenlernen' },
  { fa: 'حمل‌ونقل عمومی رایگان برای دانشجوها', en: 'Free public transport for students', de: 'Kostenloser Nahverkehr für Studierende' },
  { fa: 'مهاجرت متخصصان و آینده‌ی اقتصاد', en: 'Skilled migration and the future economy', de: 'Fachkräftemigration und die Zukunft der Wirtschaft' },
];

export const OSD_RESOURCES = [
  { name: 'ÖSD', url: 'https://www.osd.at/', label: { fa: 'سایت رسمی ÖSD — نمونه‌سؤال‌ها و فهرست مراکز', en: 'Official ÖSD site — sample papers and test centres', de: 'Offizielle ÖSD-Website — Modellsätze und Prüfungszentren' } },
  { name: 'Goethe-Institut', url: 'https://www.goethe.de/', label: { fa: 'تمرین‌های سطح‌بندی‌شده‌ی Goethe (مکمل خوبی برای ÖSD)', en: 'Goethe graded practice (a good complement to ÖSD)', de: 'Goethe-Übungen nach Niveau (gute Ergänzung zu ÖSD)' } },
  { name: 'DW Learn German', url: 'https://learngerman.dw.com/', label: { fa: 'ویدیو و تمرین‌های Deutsche Welle، رایگان', en: 'Deutsche Welle videos and exercises, free', de: 'Videos und Übungen der Deutschen Welle, kostenlos' } },
];
