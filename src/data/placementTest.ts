// ─────────────────────────────────────────────────────────────
// آزمون تعیین سطح تطبیقی — ۲۵ پرسش، ۵ پرسش برای هر سطح.
// منطق: پاسخ درست → پرسش بعدی از سطح بالاتر؛ پاسخ نادرست → سطح پایین‌تر.
// ─────────────────────────────────────────────────────────────
import type { LevelId } from '../config/levels.config';

export interface Tri { fa: string; en: string; de: string }

export interface PlacementQuestion {
  id: string;
  level: LevelId;
  /** پرسش به آلمانی؛ توضیح به سه زبان */
  prompt: string;
  options: string[];
  /** ایندکس گزینه‌ی درست (۰..۳) */
  answer: number;
  explain: Tri;
}

const q = (
  id: string, level: LevelId, prompt: string, options: string[], answer: number,
  fa: string, en: string, de: string,
): PlacementQuestion => ({ id, level, prompt, options, answer, explain: { fa, en, de } });

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // ── A1 ──
  q('p-a1-1', 'A1', 'Wie ___ du?', ['heißt', 'heißen', 'heißt du', 'heisse'], 0,
    'با ضمیر du فعل «heißt» می‌شود؛ شناسه‌ی فعل به ضمیر وابسته است.', 'With du the verb is heißt; the ending follows the pronoun.', 'Bei du lautet das Verb heißt; die Endung richtet sich nach dem Pronomen.'),
  q('p-a1-2', 'A1', 'Ich ___ aus Iran.', ['kommst', 'komme', 'kommen', 'kommt'], 1,
    'برای ich شناسه‌ی -e: ich komme.', 'For ich the ending is -e: ich komme.', 'Für ich gilt die Endung -e: ich komme.'),
  q('p-a1-3', 'A1', 'Das ist ___ Buch.', ['ein', 'eine', 'einen', 'einem'], 0,
    'Buch مذکر است (das Buch) و در حالت فاعلی ein می‌گیرد.', 'Buch is neuter (das Buch) and takes ein in the nominative.', 'Buch ist neutrum (das Buch) und steht im Nominativ mit ein.'),
  q('p-a1-4', 'A1', 'Wie viel Uhr ist es? — Es ist ___ Uhr.', ['zwei', 'zweite', 'zweiten', 'zweiter'], 0,
    'برای گفتن ساعت از عدد ساده استفاده می‌شود: zwei Uhr.', 'To tell the time you use the plain number: zwei Uhr.', 'Für die Uhrzeit nimmt man die einfache Zahl: zwei Uhr.'),
  q('p-a1-5', 'A1', 'Wo ___ du? — In Teheran.', ['wohnst', 'wohne', 'wohnt', 'wohnen'], 0,
    'با du فعل wohnen به wohnst تبدیل می‌شود.', 'With du, wohnen becomes wohnst.', 'Bei du wird wohnen zu wohnst.'),

  // ── A2 ──
  q('p-a2-1', 'A2', 'Gestern ___ ich einen Film gesehen.', ['habe', 'bin', 'hat', 'haben'], 0,
    'sehen با haben صرف می‌شود: ich habe gesehen.', 'sehen takes haben: ich habe gesehen.', 'sehen wird mit haben konjugiert: ich habe gesehen.'),
  q('p-a2-2', 'A2', 'Ich fahre ___ Berlin.', ['nach', 'in', 'zu', 'bei'], 0,
    'برای شهرها از nach استفاده می‌شود: nach Berlin.', 'For cities German uses nach: nach Berlin.', 'Bei Städten steht nach: nach Berlin.'),
  q('p-a2-3', 'A2', 'Ich helfe ___.', ['mein Bruder', 'meinem Bruder', 'meinen Bruder', 'mein Bruders'], 1,
    'helfen مفعول مضاف‌الیه (Dativ) می‌خواهد: meinem Bruder.', 'helfen takes the dative: meinem Bruder.', 'helfen verlangt den Dativ: meinem Bruder.'),
  q('p-a2-4', 'A2', 'Ich komme nicht, ___ ich krank bin.', ['weil', 'dass', 'ob', 'wenn'], 0,
    'برای بیان دلیل از weil استفاده می‌شود و فعل به پایان جمله می‌رود.', 'weil introduces a reason and sends the verb to the end.', 'weil leitet einen Grund ein und stellt das Verb ans Ende.'),
  q('p-a2-5', 'A2', 'Der Zug ___ um 8 Uhr ab.', ['fährt', 'fahrt', 'fährst', 'fahren'], 0,
    'فعل جداشدنی abfahren با فاعل مفرد سوم: er fährt … ab.', 'The separable verb abfahren with a third-person subject: er fährt … ab.', 'Das trennbare Verb abfahren mit dritter Person: er fährt … ab.'),

  // ── B1 ──
  q('p-b1-1', 'B1', 'Wenn ich Zeit ___, würde ich mehr lesen.', ['hätte', 'habe', 'hatte', 'hätte gehabt'], 0,
    'در جمله‌ی شرطی غیرواقعی از Konjunktiv II استفاده می‌شود: wenn ich Zeit hätte.', 'Unreal conditions use Konjunktiv II: wenn ich Zeit hätte.', 'Irreale Bedingungen stehen im Konjunktiv II: wenn ich Zeit hätte.'),
  q('p-b1-2', 'B1', 'Das ist der Mann, ___ ich gestern getroffen habe.', ['der', 'den', 'dem', 'dessen'], 1,
    'در جمله‌ی موصولی، «مرد» مفعول است؛ پس den.', 'In the relative clause the man is the object, so den.', 'Im Relativsatz ist der Mann das Objekt, daher den.'),
  q('p-b1-3', 'B1', 'Das Haus ___ 1990 gebaut.', ['wurde', 'wird', 'war', 'hat'], 0,
    'مجهول گذشته: wurde + Partizip II.', 'Past passive: wurde + past participle.', 'Passiv im Präteritum: wurde + Partizip II.'),
  q('p-b1-4', 'B1', 'Ich freue mich ___ deinen Besuch.', ['auf', 'über', 'an', 'mit'], 0,
    'sich freuen auf برای آینده؛ über برای چیزی که رخ داده.', 'sich freuen auf is for the future; über for what has happened.', 'sich freuen auf gilt für die Zukunft; über für Vergangenes.'),
  q('p-b1-5', 'B1', 'Ich versuche, den Text ___ lesen.', ['zu', 'um', 'für', 'damit'], 0,
    'ساختار zu + مصدر: versuchen, etwas zu tun.', 'The zu + infinitive construction: versuchen, etwas zu tun.', 'Die zu-Infinitiv-Konstruktion: versuchen, etwas zu tun.'),

  // ── B2 ──
  q('p-b2-1', 'B2', 'Der Bericht ___ bis Freitag abgeschlossen sein.', ['muss', 'müsste', 'sollte', 'will'], 0,
    'muss + Partizip II + sein ساختار مجهولِ همراه با فعل وجهی است.', 'muss + participle + sein is the passive with a modal verb.', 'muss + Partizip II + sein ist das Passiv mit Modalverb.'),
  q('p-b2-2', 'B2', '___ der schlechten Note hat er die Prüfung bestanden.', ['Trotz', 'Wegen', 'Aufgrund', 'Dank'], 0,
    'trotz یعنی «با وجودِ»؛ wegen و aufgrund یعنی «به‌دلیلِ». همه‌ی این حروف اضافه با Genitiv می‌آیند.', 'trotz means “despite”; wegen and aufgrund mean “because of”. All these prepositions take the genitive.', 'trotz bedeutet „entgegen“; wegen und aufgrund bedeuten „aufgrund von“. Alle stehen mit Genitiv.'),
  q('p-b2-3', 'B2', 'Wenn er mehr Zeit hätte, ___ er den Kurs machen.', ['würde', 'werde', 'wurde', 'würdest'], 0,
    'در جمله‌ی شرطی غیرواقعی، جمله‌ی اصلی با würde + مصدر می‌آید: würde … machen.', 'In an unreal conditional the main clause uses würde + infinitive: würde … machen.', 'Im irreale Konditionalsatz steht im Hauptsatz würde + Infinitiv: würde … machen.'),
  q('p-b2-4', 'B2', 'Die ___ des Antrags dauert drei Wochen.', ['Bearbeitung', 'bearbeiten', 'bearbeitet', 'Bearbeiter'], 0,
    'اسم‌سازی از فعل: bearbeiten → die Bearbeitung.', 'Nominalisation of the verb: bearbeiten → die Bearbeitung.', 'Nominalisierung des Verbs: bearbeiten → die Bearbeitung.'),
  q('p-b2-5', 'B2', 'Je mehr man übt, ___ besser wird man.', ['desto', 'als', 'wie', 'dass'], 0,
    'ساختار je … desto … : هرچه … ، …‌تر.', 'The je … desto … construction: the more …, the …er.', 'Die Konstruktion je … desto … : je mehr …, desto besser.'),

  // ── C1 ──
  q('p-c1-1', 'C1', 'Er sagte, er ___ keine Zeit.', ['habe', 'hat', 'hatte', 'hätte'], 0,
    'در نقل‌قول غیرمستقیم از Konjunktiv I استفاده می‌شود: er habe.', 'Indirect speech uses Konjunktiv I: er habe.', 'Die indirekte Rede steht im Konjunktiv I: er habe.'),
  q('p-c1-2', 'C1', '___ man die Lage richtig ein, erkennt man das Risiko.', ['Schätzt', 'Schätzen', 'Schätze', 'Schätzend'], 0,
    'در جمله‌ی شرطیِ بدون wenn، فعل صرف‌شده در آغاز می‌آید.', 'In a conditional without wenn, the conjugated verb comes first.', 'In einer Bedingung ohne wenn steht das konjugierte Verb am Anfang.'),
  q('p-c1-3', 'C1', 'Die Maßnahme ist ___ erhebliche Bedenken gestoßen.', ['auf', 'in', 'an', 'bei'], 0,
    'کالوکیشن: auf Bedenken stoßen.', 'Collocation: auf Bedenken stoßen.', 'Kollokation: auf Bedenken stoßen.'),
  q('p-c1-4', 'C1', 'Das Ergebnis lässt ___ viele Fragen offen.', ['zu', 'an', 'auf', 'mit'], 0,
    'فعل lassen در ساختار «lässt zu wünschen übrig / lässt viele Fragen offen» با zu می‌آید؛ این یک کالوکیشن است.', 'In the fixed pattern „lässt viele Fragen offen“ the particle zu belongs to lassen + Infinitiv structures; learn it as a collocation.', 'In „lässt viele Fragen offen“ gehört zu zur Struktur lassen + Infinitiv; lernen Sie es als Kollokation.'),
  q('p-c1-5', 'C1', 'Es handelt sich ___ ein grundlegendes Problem.', ['um', 'über', 'von', 'an'], 0,
    'sich handeln um = «به‌موردِ چیزی بودن».', 'sich handeln um = “to be about something”.', 'sich handeln um = „etwas betrifft etwas“.'),
];

/** انتخاب پرسش بعدی بر اساس سطح فعلی و پاسخ قبلی. */
export function nextQuestion(asked: Set<string>, currentLevel: number, wasCorrect: boolean | null): PlacementQuestion | null {
  const levelOrder: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  let lvl = currentLevel;
  if (wasCorrect === true) lvl = Math.min(4, lvl + 1);
  if (wasCorrect === false) lvl = Math.max(0, lvl - 1);
  // از سطح فعلی به بالا جست‌وجو کن، اگر تمام شد پایین‌تر
  for (let i = lvl; i < levelOrder.length; i++) {
    const found = PLACEMENT_QUESTIONS.find((x) => x.level === levelOrder[i] && !asked.has(x.id));
    if (found) return found;
  }
  for (let i = lvl - 1; i >= 0; i--) {
    const found = PLACEMENT_QUESTIONS.find((x) => x.level === levelOrder[i] && !asked.has(x.id));
    if (found) return found;
  }
  return null;
}

export const TOTAL_QUESTIONS = 25;
