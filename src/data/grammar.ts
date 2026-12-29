// ─────────────────────────────────────────────────────────────
// گرامر آسان آلمانی — A1 تا C1
// هر موضوع: توضیح (fa/en/de) + ۳ مثال + تمرین تعاملی + نکته‌ی خطای فارسی‌زبان‌ها
// ─────────────────────────────────────────────────────────────
import type { LevelId } from '../config/levels.config';

export type Tri = { fa: string; en: string; de: string };
export interface GrammarExample { german: string; fa: string; en: string; de: string }
export interface GrammarExercise { prompt: Tri; options: string[]; answer: number; explain: Tri }
export interface GrammarTopic {
  id: string;
  level: LevelId;
  title: Tri;
  summary: Tri;
  explanation: Tri;
  examples: GrammarExample[];
  exercise: GrammarExercise;
  tip: Tri;
}

const t = (fa: string, en: string, de: string): Tri => ({ fa, en, de });

export const GRAMMAR: GrammarTopic[] = [
  // ═══════════════════════ A1 ═══════════════════════
  {
    id: 'a1-alphabet', level: 'A1',
    title: t('الفبا و تلفظ', 'Alphabet & Pronunciation', 'Alphabet & Aussprache'),
    summary: t('۲۶ حرف پایه + ä ö ü ß؛ کلید خواندن درست از روز اول.', '26 base letters + ä ö ü ß; the key to reading correctly from day one.', '26 Grundbuchstaben + ä ö ü ß; der Schlüssel zum richtigen Lesen ab Tag eins.'),
    explanation: t(
      'آلمانی ۲۶ حرف پایه دارد به‌علاوه‌ی ä، ö، ü و ß (اس‌تسِت). خبر خوب برای فارسی‌زبان‌ها: آلمانی تقریباً «همان‌طور که نوشته می‌شود خوانده می‌شود» و استثناهای تلفظی‌اش محدود است. سه نکته‌ی کلیدی: اول، حروف صدادار بلند و کوتاه معنا را عوض می‌کنند (Staat / Stadt). دوم، «ei» مثل «آی» و «ie» مثل «ای» کشیده خوانده می‌شود؛ «eu/äu» صدای «اوی» می‌دهد و «sch» مثل «ش» است. سوم، «v» در واژه‌های آلمانی مثل «ف» تلفظ می‌شود (Vater) ولی در واژه‌های وام‌گرفته مثل «و» (Vase). حرف «ß» صدای «س» دارد و هرگز در آغاز واژه نمی‌آید. تمرین روزانه: هر روز ده واژه را با صدای بلند بخوانید و ضبط کنید؛ گوش شما سریع‌تر از چشم‌تان تلفظ را اصلاح می‌کند.',
      'German has 26 base letters plus ä, ö, ü and ß. Pronunciation is largely regular: long and short vowels change meaning (Staat/Stadt), "ei" sounds like "eye", "ie" like a long "ee", "eu/äu" like "oy", "sch" like "sh", and "v" is often pronounced "f". Read ten words aloud daily and record yourself.',
      'Deutsch hat 26 Grundbuchstaben plus ä, ö, ü und ß. Die Aussprache ist weitgehend regelmäßig: lange und kurze Vokale unterscheiden Bedeutung (Staat/Stadt), "ei" klingt wie "ai", "ie" wie ein langes "i", "eu/äu" wie "oi", "sch" wie "sch". Lesen Sie täglich zehn Wörter laut und nehmen Sie sich auf.',
    ),
    examples: [
      { german: 'Die Schule ist groß.', fa: 'مدرسه بزرگ است.', en: 'The school is big.', de: 'Die Schule ist groß.' },
      { german: 'Mein Bruder heißt Thomas.', fa: 'برادرم توماس نام دارد.', en: 'My brother is called Thomas.', de: 'Mein Bruder heißt Thomas.' },
      { german: 'Ich trinke gern Tee.', fa: 'من چای دوست دارم بنوشم.', en: 'I like drinking tea.', de: 'Ich trinke gern Tee.' },
    ],
    exercise: { prompt: t('کدام واژه صدای «ش» دارد؟', 'Which word contains the "sh" sound?', 'Welches Wort enthält den "sch"-Laut?'), options: ['Straße', 'Schule', 'Sonne', 'Buch'], answer: 1, explain: t('«Schule» با «sch» شروع می‌شود که مثل «ش» تلفظ می‌شود.', '"Schule" starts with "sch", pronounced like "sh".', '"Schule" beginnt mit "sch", gesprochen wie "sch".') },
    tip: t('خطای رایج فارسی‌زبان‌ها: یکسان تلفظ کردن «ü» و «u». برای «ü» لب‌ها را گرد کنید ولی «ای» بگویید — مثل «تو» با لب‌های بسته‌تر.', 'Common Persian-speaker mistake: pronouncing ü like u. Round your lips as if saying "oo" but say "ee".', 'Häufiger Fehler bei Persischsprachigen: ü wie u sprechen. Lippen runden, aber "i" sagen.'),
  },
  {
    id: 'a1-praesens', level: 'A1',
    title: t('فعل‌های منظم در زمان حال (Präsens)', 'Regular Verbs in the Present (Präsens)', 'Regelmäßige Verben im Präsens'),
    summary: t('پسوندهای -e, -st, -t, -en؛ ستون فقرات هر جمله‌ی آلمانی.', 'Endings -e, -st, -t, -en: the backbone of every German sentence.', 'Endungen -e, -st, -t, -en: das Rückgrat jedes deutschen Satzes.'),
    explanation: t(
      'در زمان حال آلمانی، ریشه‌ی فعل را می‌گیریم و شناسه‌ی شخص را به آن اضافه می‌کنیم. الگو: ich → -e، du → -st، er/sie/es → -t، wir → -en، ihr → -t، sie/Sie → -en. مثلاً machen: ich mache, du machst, er macht, wir machen, ihr macht, sie machen. دو نکته‌ی مهم: اگر ریشه به -t یا -d ختم شود (arbeiten, finden)، برای روانی تلفظ یک «e» اضافه می‌شود: du arbeitest, er arbeitet. اگر ریشه به -s، -ß، -z ختم شود، «s» دوم در du حذف می‌شود: du heißt (نه heißst). فعل در جمله‌ی خبری همیشه جایگاه دوم را می‌گیرد. برای پرسش بله/خیر، فعل به جایگاه اول می‌رود: Machst du Sport?',
      'In the present tense you add personal endings to the verb stem: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Stems ending in -t/-d add an e (du arbeitest). Stems ending in -s/-ß/-z drop the second s (du heißt). The verb always occupies position two in a statement, and position one in a yes/no question.',
      'Im Präsens hängt man Endungen an den Verbstamm: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Stämme auf -t/-d erhalten ein e (du arbeitest). Stämme auf -s/-ß/-z verlieren das zweite s (du heißt). Das Verb steht im Aussagesatz auf Position zwei, in Ja/Nein-Fragen auf Position eins.',
    ),
    examples: [
      { german: 'Ich wohne in Teheran.', fa: 'من در تهران زندگی می‌کنم.', en: 'I live in Tehran.', de: 'Ich wohne in Teheran.' },
      { german: 'Du lernst sehr schnell.', fa: 'تو خیلی سریع یاد می‌گیری.', en: 'You learn very fast.', de: 'Du lernst sehr schnell.' },
      { german: 'Arbeitest du am Samstag?', fa: 'شنبه کار می‌کنی؟', en: 'Do you work on Saturday?', de: 'Arbeitest du am Samstag?' },
    ],
    exercise: { prompt: t('جای خالی: Er ___ Fußball. (spielen)', 'Fill in: Er ___ football. (spielen)', 'Lücke: Er ___ Fußball. (spielen)'), options: ['spiele', 'spielst', 'spielt', 'spielen'], answer: 2, explain: t('برای er/sie/es پسوند -t اضافه می‌شود: er spielt.', 'For er/sie/es add -t: er spielt.', 'Für er/sie/es hängt man -t an: er spielt.') },
    tip: t('خطای رایج: گفتن «ich bin 20 Jahre» به‌جای «ich bin 20 Jahre alt». صفت alt را فراموش نکنید.', 'Common mistake: "ich bin 20 Jahre" instead of "ich bin 20 Jahre alt". Don’t drop "alt".', 'Häufiger Fehler: "ich bin 20 Jahre" statt "ich bin 20 Jahre alt". Das Wort "alt" nicht vergessen.'),
  },
  {
    id: 'a1-sein-haben', level: 'A1',
    title: t('فعل‌های بی‌قاعده‌ی مهم: sein, haben, werden', 'Key Irregular Verbs: sein, haben, werden', 'Wichtige unregelmäßige Verben: sein, haben, werden'),
    summary: t('سه فعلی که بدون آن‌ها هیچ جمله‌ای ساخته نمی‌شود.', 'Three verbs without which no sentence is possible.', 'Drei Verben, ohne die kein Satz möglich ist.'),
    explanation: t(
      'این سه فعل را باید مثل نام خودتان حفظ کنید. sein (بودن): ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. haben (داشتن): ich habe, du hast, er hat, wir haben, ihr habt, sie haben. werden (شدن/آینده): ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. کاربردها: sein برای هویت، شغل، ملیت و صفت‌ها (Ich bin Lehrerin); haben برای مالکیت و بعضی عبارت‌ها (Ich habe Hunger, Ich habe Zeit); werden هم برای تغییر حالت (Es wird kalt) و هم برای ساخت آینده (Ich werde morgen kommen) و هم برای مجهول. دقت کنید که در فارسی «بودن» و «داشتن» گاهی با هم اشتباه می‌شوند: «من ۲۵ سالمه» در آلمانی «Ich bin 25 Jahre alt» است، نه «Ich habe».',
      'Learn these by heart. sein: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. haben: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. Use sein for identity and adjectives, haben for possession and fixed phrases (Hunger haben), werden for change and the future tense.',
      'Diese drei Verben muss man auswendig können. sein: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. haben: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. sein für Identität und Adjektive, haben für Besitz (Hunger haben), werden für Veränderung und Futur.',
    ),
    examples: [
      { german: 'Ich bin Student und habe wenig Zeit.', fa: 'من دانشجو هستم و وقت کمی دارم.', en: 'I am a student and have little time.', de: 'Ich bin Student und habe wenig Zeit.' },
      { german: 'Wo bist du geboren?', fa: 'کجا به دنیا آمده‌ای؟', en: 'Where were you born?', de: 'Wo bist du geboren?' },
      { german: 'Es wird heute Abend kalt.', fa: 'امشب هوا سرد می‌شود.', en: 'It is getting cold tonight.', de: 'Es wird heute Abend kalt.' },
    ],
    exercise: { prompt: t('جای خالی: Wir ___ aus dem Iran.', 'Fill in: We ___ from Iran.', 'Lücke: Wir ___ aus dem Iran.'), options: ['bin', 'seid', 'sind', 'ist'], answer: 2, explain: t('برای wir همیشه «sind»: Wir sind aus dem Iran.', 'For wir always "sind": Wir sind aus dem Iran.', 'Für wir immer "sind": Wir sind aus dem Iran.') },
    tip: t('خطای رایج: «Ich habe 22 Jahre» غلط است؛ درست: «Ich bin 22 Jahre alt».', 'Common mistake: "Ich habe 22 Jahre" is wrong; correct: "Ich bin 22 Jahre alt".', 'Häufiger Fehler: "Ich habe 22 Jahre" ist falsch; richtig: "Ich bin 22 Jahre alt".'),
  },
  {
    id: 'a1-modalverben', level: 'A1',
    title: t('فعل‌های وجهی (Modalverben)', 'Modal Verbs (Modalverben)', 'Modalverben'),
    summary: t('können, müssen, wollen, mögen, dürfen, sollen — خواستن، توانستن، بایستن.', 'können, müssen, wollen, mögen, dürfen, sollen — ability, necessity, desire.', 'können, müssen, wollen, mögen, dürfen, sollen — Können, Müssen, Wollen.'),
    explanation: t(
      'فعل وجهی حال‌وهوای جمله را عوض می‌کند و فعل اصلی به شکل مصدر (Infinitiv) در انتهای جمله می‌آید. صرف: ich kann/muss/will/mag/darf/soll، du kannst/musst/willst/magst/darfst/sollst، er kann/muss/will/mag/darf/soll. توجه کنید که ich و er/sie/es در این افعال شکل یکسان دارند و هیچ پسوندی نمی‌گیرند. معناها: können = توانستن (Ich kann schwimmen)، müssen = مجبور بودن (Ich muss gehen)، wollen = خواستن قوی (Ich will studieren)، mögen = دوست داشتن (Ich mag Kaffee)، dürfen = اجازه داشتن (Darf ich fragen?)، sollen = بایدِ توصیه‌ای (Du sollst mehr schlafen). ساختار جمله: Subjekt + Modalverb + ... + Infinitiv.',
      'Modal verbs change the mood of a sentence and push the main verb to the end in infinitive form. ich/er forms share one form with no ending: ich kann, er kann. Meanings: können = ability, müssen = obligation, wollen = strong desire, mögen = liking, dürfen = permission, sollen = recommendation. Pattern: subject + modal + ... + infinitive.',
      'Modalverben verändern die Aussage; das Hauptverb steht im Infinitiv am Satzende. ich/er-Formen sind identisch und endungslos: ich kann, er kann. Bedeutungen: können = Fähigkeit, müssen = Pflicht, wollen = starker Wunsch, mögen = Vorliebe, dürfen = Erlaubnis, sollen = Empfehlung. Muster: Subjekt + Modalverb + ... + Infinitiv.',
    ),
    examples: [
      { german: 'Ich kann ein bisschen Deutsch sprechen.', fa: 'من می‌توانم کمی آلمانی صحبت کنم.', en: 'I can speak a little German.', de: 'Ich kann ein bisschen Deutsch sprechen.' },
      { german: 'Du musst heute lernen.', fa: 'امروز باید درس بخوانی.', en: 'You have to study today.', de: 'Du musst heute lernen.' },
      { german: 'Darf ich hier rauchen?', fa: 'اجازه دارم اینجا سیگار بکشم؟', en: 'May I smoke here?', de: 'Darf ich hier rauchen?' },
    ],
    exercise: { prompt: t('جای خالی: Ich ___ nicht kommen, ich habe keine Zeit. (توانستن)', 'Fill in: I ___ not come, I have no time. (ability)', 'Lücke: Ich ___ nicht kommen, ich habe keine Zeit. (Fähigkeit)'), options: ['muss', 'kann', 'will', 'darf'], answer: 1, explain: t('«نمی‌توانم» = kann nicht.', '"Cannot" = kann nicht.', '"Nicht können" = kann nicht.') },
    tip: t('خطای رایج: جای فعل اصلی. «Ich kann sprechen Deutsch» غلط است؛ «Ich kann Deutsch sprechen».', 'Common mistake: word order. "Ich kann sprechen Deutsch" is wrong; say "Ich kann Deutsch sprechen".', 'Häufiger Fehler: Wortstellung. "Ich kann sprechen Deutsch" ist falsch; richtig: "Ich kann Deutsch sprechen".'),
  },
  {
    id: 'a1-artikel', level: 'A1',
    title: t('حرف تعریف معین و نامعین', 'Definite & Indefinite Articles', 'Bestimmter & unbestimmter Artikel'),
    summary: t('der/die/das و ein/eine؛ چرا آلمانی «جنس» دارد.', 'der/die/das and ein/eine; why German has gender.', 'der/die/das und ein/eine; warum Deutsch ein Genus hat.'),
    explanation: t(
      'هر اسم آلمانی یکی از سه جنس مذکر (der)، مؤنث (die) یا خنثی (das) را دارد و این جنس را باید همراه با خود اسم حفظ کرد؛ یعنی «Tisch» را باید «der Tisch» یاد بگیرید. حرف تعریف معین برای چیز مشخص یا چیزی که قبلاً گفته شده به کار می‌رود (der Mann, die Frau, das Kind) و نامعین برای چیز ناآشنا یا اول‌بار (ein Mann, eine Frau, ein Kind). در حالت فاعلی (Nominativ) همین سه شکل را داریم: der/die/das و ein/eine/ein. نشانه‌های جنسیت: پسوندهای -ung، -heit، -keit، -schaft، -ei معمولاً مؤنث‌اند (die Zeitung, die Freiheit)؛ -er برای شغل‌ها اغلب مذکر است (der Lehrer)؛ -chen و -lein همیشه خنثی‌اند (das Mädchen).',
      'Every German noun has a gender: der (masculine), die (feminine), das (neuter), and you must learn the noun together with its article. Use the definite article for specific or previously mentioned things, the indefinite article for unknown or first-mentioned ones. Nominative forms: der/die/das and ein/eine/ein. Suffixes -ung, -heit, -keit, -schaft, -ei are usually feminine; -chen and -lein always neuter.',
      'Jedes deutsche Nomen hat ein Genus: der, die oder das – bitte immer mit Artikel lernen. Bestimmte Artikel stehen bei Bekanntem, unbestimmte bei Neuem. Nominativ: der/die/das und ein/eine/ein. Endungen -ung, -heit, -keit, -schaft, -ei sind meist feminin; -chen und -lein immer neutrum.',
    ),
    examples: [
      { german: 'Das ist ein Buch. Das Buch ist interessant.', fa: 'این یک کتاب است. کتاب جالب است.', en: 'This is a book. The book is interesting.', de: 'Das ist ein Buch. Das Buch ist interessant.' },
      { german: 'Die Universität ist alt.', fa: 'دانشگاه قدیمی است.', en: 'The university is old.', de: 'Die Universität ist alt.' },
      { german: 'Ich brauche einen Tisch.', fa: 'من به یک میز نیاز دارم.', en: 'I need a table.', de: 'Ich brauche einen Tisch.' },
    ],
    exercise: { prompt: t('جای خالی: ___ Zeitung liegt auf dem Tisch.', 'Fill in: ___ newspaper is on the table.', 'Lücke: ___ Zeitung liegt auf dem Tisch.'), options: ['Der', 'Die', 'Das', 'Den'], answer: 1, explain: t('پسوند -ung معمولاً مؤنث است: die Zeitung.', 'The suffix -ung is usually feminine: die Zeitung.', 'Die Endung -ung ist meist feminin: die Zeitung.') },
    tip: t('خطای رایج فارسی‌زبان‌ها: نادیده گرفتن جنسیت و گفتن «das Universität». همیشه اسم را با حرف تعریفش حفظ کنید.', 'Common mistake: ignoring gender and saying "das Universität". Always memorise the noun with its article.', 'Häufiger Fehler: das Genus ignorieren und "das Universität" sagen. Nomen immer mit Artikel lernen.'),
  },
  {
    id: 'a1-personalpronomen', level: 'A1',
    title: t('ضمایر شخصی در حالت فاعلی', 'Personal Pronouns in the Nominative', 'Personalpronomen im Nominativ'),
    summary: t('ich, du, er, sie, es, wir, ihr, sie/Sie — و تفاوت du با Sie.', 'ich, du, er, sie, es, wir, ihr, sie/Sie — and du vs. Sie.', 'ich, du, er, sie, es, wir, ihr, sie/Sie — und du vs. Sie.'),
    explanation: t(
      'ضمایر فاعلی جای اسم را می‌گیرند و شناسه‌ی فعل را تعیین می‌کنند: ich (من)، du (تو، غیررسمی)، er (او، مذکر)، sie (او، مؤنث)، es (آن، خنثی)، wir (ما)، ihr (شما، جمع غیررسمی)، sie (آن‌ها) و Sie (شما، رسمی — همیشه با حرف بزرگ). مهم‌ترین نکته‌ی فرهنگی: در محیط کار، دانشگاه، اداره و با غریبه‌ها از Sie استفاده کنید؛ du را فقط برای دوستان، هم‌سن‌ها، اعضای خانواده و در فضای غیررسمی به کار ببرید. فعل همراه Sie همیشه جمع است: Sie sind, Sie haben. ضمیر es برای اشیا و مفاهیم خنثی به کار می‌رود و در جمله‌های بی‌فاعل هم می‌آید: Es regnet (باران می‌بارد).',
      'Nominative pronouns replace the subject and determine the verb ending: ich, du, er, sie, es, wir, ihr, sie, Sie. Use Sie (capitalised, plural verb) for strangers, at work and at university; du only with friends, family and peers. "es" is used for neuter nouns and impersonal statements like "Es regnet".',
      'Nominativpronomen ersetzen das Subjekt: ich, du, er, sie, es, wir, ihr, sie, Sie. Sie (groß, Pluralverb) für Fremde, Beruf und Universität; du nur für Freunde, Familie und Gleichaltrige. "es" steht für neutrale Dinge und unpersönliche Aussagen wie "Es regnet".',
    ),
    examples: [
      { german: 'Sie sind Lehrerin, nicht wahr?', fa: 'شما معلم هستید، درست است؟', en: 'You are a teacher, aren’t you?', de: 'Sie sind Lehrerin, nicht wahr?' },
      { german: 'Wir kommen aus Schiraz.', fa: 'ما اهل شیراز هستیم.', en: 'We come from Shiraz.', de: 'Wir kommen aus Schiraz.' },
      { german: 'Es regnet seit drei Tagen.', fa: 'سه روز است که باران می‌بارد.', en: 'It has been raining for three days.', de: 'Es regnet seit drei Tagen.' },
    ],
    exercise: { prompt: t('در یک اداره با مدیر چطور خطاب می‌کنید؟', 'How do you address a manager in an office?', 'Wie sprechen Sie einen Chef im Büro an?'), options: ['du', 'ihr', 'Sie', 'er'], answer: 2, explain: t('در محیط رسمی همیشه از Sie استفاده کنید.', 'Always use Sie in formal settings.', 'In formellen Situationen immer Sie verwenden.') },
    tip: t('خطای رایج: کوچک نوشتن «sie» به‌جای «Sie» در نامه‌ی رسمی. این اشتباه در ایمیل‌های اداری بد دیده می‌شود.', 'Common mistake: writing "sie" instead of "Sie" in formal letters. It looks bad in business emails.', 'Häufiger Fehler: "sie" statt "Sie" in formellen Briefen. Das wirkt in Geschäfts-E-Mails schlecht.'),
  },
  {
    id: 'a1-genus', level: 'A1',
    title: t('جنس دستوری اسم (Genus: der/die/das)', 'Grammatical Gender (Genus: der/die/das)', 'Grammatisches Geschlecht (Genus: der/die/das)'),
    summary: t('قواعد حدس جنسیت از پسوند و معنا + راهکار حفظ کردن.', 'Rules of thumb for guessing gender + a memorisation strategy.', 'Faustregeln für das Genus + eine Lernstrategie.'),
    explanation: t(
      'جنس اسم در آلمانی لزوماً با معنای آن ارتباط ندارد: «دختر» (das Mädchen) خنثی است و «قاشق» (der Löffel) مذکر. با این حال چند قاعده‌ی راهنما کمک‌کننده است. مذکر: روزها، ماه‌ها، فصل‌ها (der Montag, der Sommer)، مکان‌ها و جهت‌ها (der Bahnhof, der Norden)، پسوندهای -er، -en، -el در ابزارها (der Löffel)، شغل‌های مردانه. مؤنث: پسوندهای -ung، -heit، -keit، -schaft، -ei، -ion، -tät، -ik (die Wohnung, die Universität)، اعداد به‌عنوان اسم (die Eins). خنثی: مصدرهای اسم‌شده (das Essen, das Lesen)، پسوندهای -chen و -lein (das Mädchen)، نام کشورها و شهرها (das Deutschland? نه — کشورها معمولاً بدون حرف تعریف‌اند ولی با صفت das schöne Deutschland می‌گیرند).',
      'Gender often has no link to meaning: "das Mädchen" (girl) is neuter. Still, suffixes help: -ung, -heit, -keit, -schaft, -ei, -ion, -tät, -ik are usually feminine; -er, -en, -el are often masculine; -chen and -lein are always neuter; nominalised infinitives (das Essen) are neuter. Learn each noun with its article and colour.',
      'Das Genus hat oft nichts mit der Bedeutung zu tun: "das Mädchen" ist neutrum. Endungen helfen: -ung, -heit, -keit, -schaft, -ei, -ion, -tät, -ik meist feminin; -er, -en, -el oft maskulin; -chen und -lein immer neutrum; substantivierte Infinitive (das Essen) neutrum. Nomen mit Artikel und Farbe lernen.',
    ),
    examples: [
      { german: 'Die Wohnung ist klein, aber gemütlich.', fa: 'آپارتمان کوچک است اما دنج.', en: 'The flat is small but cosy.', de: 'Die Wohnung ist klein, aber gemütlich.' },
      { german: 'Das Essen schmeckt sehr gut.', fa: 'غذا خیلی خوشمزه است.', en: 'The food tastes very good.', de: 'Das Essen schmeckt sehr gut.' },
      { german: 'Der Sommer in Berlin ist schön.', fa: 'تابستان در برلین زیباست.', en: 'Summer in Berlin is beautiful.', de: 'Der Sommer in Berlin ist schön.' },
    ],
    exercise: { prompt: t('کدام اسم مؤنث است؟', 'Which noun is feminine?', 'Welches Nomen ist feminin?'), options: ['das Essen', 'die Universität', 'der Bahnhof', 'das Mädchen'], answer: 1, explain: t('پسوند -tät نشانه‌ی مؤنث بودن است: die Universität.', 'The suffix -tät signals feminine: die Universität.', 'Die Endung -tät zeigt feminin: die Universität.') },
    tip: t('خطای رایج: حفظ کردن لیست واژه بدون حرف تعریف. از روز اول با سه رنگ (آبی/قرمز/سبز) اسم‌ها را یادداشت کنید.', 'Common mistake: learning word lists without articles. Colour-code nouns (blue/red/green) from day one.', 'Häufiger Fehler: Vokabellisten ohne Artikel lernen. Nomen von Anfang an farbig markieren (blau/rot/grün).'),
  },
  {
    id: 'a1-plural', level: 'A1',
    title: t('جمع اسم (Plural)', 'Noun Plurals (Plural)', 'Pluralbildung'),
    summary: t('پنج الگوی اصلی جمع: -e, -er, -(e)n, -s, بدون پسوند (+ Umlaut).', 'Five main plural patterns: -e, -er, -(e)n, -s, no ending (+ umlaut).', 'Fünf Hauptmuster: -e, -er, -(e)n, -s, endungslos (+ Umlaut).'),
    explanation: t(
      'در آلمانی جمع بستن قاعده‌ی واحد ندارد و باید همراه با اسم یاد گرفته شود. پنج الگوی پرکاربرد: ۱) پسوند -e (گاهی با Umlaut): der Tisch → die Tische, die Hand → die Hände. ۲) پسوند -er (اغلب با Umlaut): das Kind → die Kinder, das Buch → die Bücher. ۳) پسوند -(e)n: die Frau → die Frauen, der Student → die Studenten. ۴) پسوند -s برای واژه‌های وام‌گرفته: das Auto → die Autos, das Café → die Cafés. ۵) بدون پسوند (اغلب با Umlaut): der Lehrer → die Lehrer, der Apfel → die Äpfel. اسم‌های مؤنث تقریباً همیشه -(e)n می‌گیرند و اسم‌های خنثی بیشتر -er یا -e. در جمع، حرف تعریف همیشه «die» است: die Kinder, die Bücher.',
      'German plurals follow no single rule; learn them with the noun. Five patterns: -e (der Tisch → die Tische), -er often with umlaut (das Buch → die Bücher), -(e)n (die Frau → die Frauen), -s for loanwords (das Auto → die Autos), and no ending with umlaut (der Apfel → die Äpfel). All plurals use "die".',
      'Pluralbildung folgt keiner einheitlichen Regel; bitte mitlernen. Fünf Muster: -e (die Tische), -er oft mit Umlaut (die Bücher), -(e)n (die Frauen), -s bei Fremdwörtern (die Autos), endungslos mit Umlaut (die Äpfel). Im Plural immer "die".',
    ),
    examples: [
      { german: 'Die Kinder spielen im Park.', fa: 'بچه‌ها در پارک بازی می‌کنند.', en: 'The children are playing in the park.', de: 'Die Kinder spielen im Park.' },
      { german: 'Ich kaufe zwei Bücher.', fa: 'من دو کتاب می‌خرم.', en: 'I am buying two books.', de: 'Ich kaufe zwei Bücher.' },
      { german: 'Die Frauen arbeiten hier.', fa: 'زنان اینجا کار می‌کنند.', en: 'The women work here.', de: 'Die Frauen arbeiten hier.' },
    ],
    exercise: { prompt: t('جمع کدام واژه صحیح است؟ (das Auto)', 'Which plural is correct? (das Auto)', 'Welcher Plural ist richtig? (das Auto)'), options: ['die Autoe', 'die Autos', 'die Auten', 'die Auter'], answer: 1, explain: t('واژه‌های وام‌گرفته معمولاً جمع -s می‌گیرند: die Autos.', 'Loanwords usually take -s: die Autos.', 'Fremdwörter nehmen meist -s: die Autos.') },
    tip: t('خطای رایج: «die Leute» جمع «das Leut» نیست؛ Leute خودش جمع است و معنای «مردم» دارد.', 'Common mistake: "die Leute" has no singular; it already means "people".', 'Häufiger Fehler: "die Leute" hat keinen Singular und bedeutet bereits "Menschen".'),
  },
  {
    id: 'a1-negation', level: 'A1',
    title: t('منفی‌سازی: nicht و kein', 'Negation: nicht and kein', 'Verneinung: nicht und kein'),
    summary: t('nicht برای فعل/صفت/قید، kein برای اسم — تفاوت را بشناسید.', 'nicht for verbs/adjectives/adverbs, kein for nouns — know the difference.', 'nicht für Verben/Adjektive/Adverbien, kein für Nomen — der Unterschied.'),
    explanation: t(
      'برای منفی کردن جمله دو ابزار داریم. «nicht» فعل، صفت، قید یا کل جمله را منفی می‌کند و معمولاً نزدیک به عنصری می‌آید که منفی می‌شود، ولی در جمله‌های ساده اغلب انتهای جمله (پیش از فعل دوم) قرار می‌گیرد: Ich verstehe das nicht. Er ist nicht müde. «kein» اسم را منفی می‌کند و مثل حرف تعریف نامعین صرف می‌شود: kein (مذکر/خنثی فاعلی)، keine (مؤنث/جمع)، keinen (مذکر مفعولی). مثال: Ich habe kein Geld. Ich habe keine Zeit. Ich habe keinen Bruder. قاعده‌ی طلایی: اگر در جمله‌ی مثبت «ein/eine» یا بدون حرف تعریف بود، در منفی «kein» می‌آید؛ اگر «der/die/das» یا فعل بود، «nicht». «Ich bin nicht Student» درست است، نه «Ich bin kein Student»؟ در واقع هر دو ممکن است، ولی «Ich bin kein Student» تأکید بیشتری دارد.',
      'Use "nicht" to negate verbs, adjectives, adverbs or whole clauses (Ich verstehe das nicht). Use "kein" to negate nouns and inflect it like an indefinite article: kein/keine/keinen. Golden rule: if the positive sentence had ein/eine or no article, negate with kein; otherwise use nicht.',
      'Mit "nicht" verneint man Verben, Adjektive, Adverbien oder ganze Sätze (Ich verstehe das nicht). Mit "kein" verneint man Nomen; es wird wie ein unbestimmter Artikel gebeugt: kein/keine/keinen. Goldene Regel: Stand im positiven Satz ein/eine oder kein Artikel, dann "kein"; sonst "nicht".',
    ),
    examples: [
      { german: 'Ich habe keine Zeit.', fa: 'من وقت ندارم.', en: 'I have no time.', de: 'Ich habe keine Zeit.' },
      { german: 'Das ist nicht mein Buch.', fa: 'این کتاب من نیست.', en: 'That is not my book.', de: 'Das ist nicht mein Buch.' },
      { german: 'Wir trinken keinen Kaffee.', fa: 'ما قهوه نمی‌نوشیم.', en: 'We don’t drink coffee.', de: 'Wir trinken keinen Kaffee.' },
    ],
    exercise: { prompt: t('جای خالی: Ich habe ___ Geld.', 'Fill in: I have ___ money.', 'Lücke: Ich habe ___ Geld.'), options: ['nicht', 'kein', 'keine', 'keinen'], answer: 1, explain: t('«Geld» خنثی است و مفعولی، پس kein.', '"Geld" is neuter and accusative, so kein.', '"Geld" ist neutrum und Akkusativ, also kein.') },
    tip: t('خطای رایج: «Ich habe nicht Zeit» غلط است؛ اسم با kein منفی می‌شود: «Ich habe keine Zeit».', 'Common mistake: "Ich habe nicht Zeit" is wrong; nouns take kein: "Ich habe keine Zeit".', 'Häufiger Fehler: "Ich habe nicht Zeit" ist falsch; Nomen mit kein: "Ich habe keine Zeit".'),
  },
  {
    id: 'a1-possessiv', level: 'A1',
    title: t('ضمایر ملکی (Possessivartikel)', 'Possessive Articles (Possessivartikel)', 'Possessivartikel'),
    summary: t('mein, dein, sein, ihr, unser, euer — مالکیت در شش شخص.', 'mein, dein, sein, ihr, unser, euer — possession in six persons.', 'mein, dein, sein, ihr, unser, euer — Besitz in sechs Personen.'),
    explanation: t(
      'ضمایر ملکی نشان می‌دهند چیزی متعلق به چه کسی است. ریشه‌ها: ich → mein، du → dein، er/es → sein، sie (مفرد) → ihr، wir → unser، ihr → euer، sie/Sie → ihr/Ihr. این ریشه‌ها مثل حرف تعریف نامعین پسوند می‌گیرند: با اسم مذکر/خنثی در حالت فاعلی بدون پسوند (mein Vater, mein Kind)، با اسم مؤنث «-e» (meine Mutter) و با جمع «-e» (meine Eltern). در حالت مفعولی مذکر «-en» می‌گیرد (meinen Vater). دقت کنید: «sein» هم فعل است هم ضمیر ملکی؛ «ihr» هم ضمیر «شما» است هم «مال او (مؤنث)». euer در حالت‌های پسونددار به «eure» تبدیل می‌شود: eure Mutter.',
      'Possessive articles show ownership: mein, dein, sein, ihr, unser, euer, ihr/Ihr. They take the same endings as ein: no ending before masculine/neuter nominative nouns (mein Vater, mein Kind), -e before feminine and plural (meine Mutter, meine Eltern), -en in masculine accusative (meinen Vater). "euer" becomes "eure" when an ending is added.',
      'Possessivartikel zeigen Besitz: mein, dein, sein, ihr, unser, euer, ihr/Ihr. Sie werden wie "ein" gebeugt: keine Endung bei maskulin/neutrum im Nominativ (mein Vater, mein Kind), -e bei feminin und Plural (meine Mutter, meine Eltern), -en im Akkusativ maskulin (meinen Vater). "euer" wird zu "eure".',
    ),
    examples: [
      { german: 'Meine Schwester wohnt in München.', fa: 'خواهرم در مونیخ زندگی می‌کند.', en: 'My sister lives in Munich.', de: 'Meine Schwester wohnt in München.' },
      { german: 'Ist das dein Handy?', fa: 'این گوشی توست؟', en: 'Is this your phone?', de: 'Ist das dein Handy?' },
      { german: 'Unsere Eltern kommen zu Besuch.', fa: 'والدین ما به دیدار می‌آیند.', en: 'Our parents are coming to visit.', de: 'Unsere Eltern kommen zu Besuch.' },
    ],
    exercise: { prompt: t('جای خالی: Das ist ___ Mutter. (مال من)', 'Fill in: That is ___ mother. (mine)', 'Lücke: Das ist ___ Mutter. (meine)'), options: ['mein', 'meine', 'meinen', 'meiner'], answer: 1, explain: t('«Mutter» مؤنث است، پس meine.', '"Mutter" is feminine, so meine.', '"Mutter" ist feminin, also meine.') },
    tip: t('خطای رایج: «mein Mutter» غلط است چون Mutter مؤنث است: «meine Mutter».', 'Common mistake: "mein Mutter" is wrong because Mutter is feminine: "meine Mutter".', 'Häufiger Fehler: "mein Mutter" ist falsch, weil Mutter feminin ist: "meine Mutter".'),
  },
  {
    id: 'a1-satzstellung', level: 'A1',
    title: t('ترتیب کلمات در جمله‌ی ساده و پرسشی', 'Word Order in Statements and Questions', 'Wortstellung im Aussage- und Fragesatz'),
    summary: t('فعل در جایگاه دوم؛ در پرسش بله/خیر در جایگاه اول.', 'Verb in position two; in yes/no questions in position one.', 'Verb auf Position zwei; in Ja/Nein-Fragen auf Position eins.'),
    explanation: t(
      'قاعده‌ی طلایی آلمانی: در جمله‌ی خبری، فعل صرف‌شده همیشه در جایگاه دوم است. جایگاه اول می‌تواند فاعل یا هر عنصر دیگری باشد؛ اگر قید زمان اول بیاید، فاعل بعد از فعل قرار می‌گیرد: Ich gehe heute zur Schule / Heute gehe ich zur Schule. در پرسش بله/خیر، فعل به جایگاه اول می‌رود و فاعل بعد از آن می‌آید: Gehst du zur Schule? در پرسش با کلمه‌ی پرسشی (W-Frage)، کلمه‌ی پرسشی جایگاه اول، فعل جایگاه دوم و فاعل جایگاه سوم است: Wohin gehst du? کلمات پرسشی مهم: wer، was، wo، wohin، woher، wann، wie، warum، wie viel. در جمله‌ی امری فعل در جایگاه اول می‌آید: Komm her!',
      'Golden rule: in a statement the conjugated verb is always in position two. Position one can hold the subject or another element; if an adverb comes first, the subject moves behind the verb (Heute gehe ich zur Schule). Yes/no questions start with the verb; W-questions start with the question word, verb second. Imperatives start with the verb.',
      'Goldene Regel: Im Aussagesatz steht das konjugierte Verb immer auf Position zwei. Auf Position eins kann das Subjekt oder ein anderes Element stehen; steht ein Adverb vorn, folgt das Subjekt nach dem Verb (Heute gehe ich zur Schule). Ja/Nein-Fragen beginnen mit dem Verb; W-Fragen mit dem Fragewort, Verb auf zwei. Imperativ beginnt mit dem Verb.',
    ),
    examples: [
      { german: 'Heute lerne ich Deutsch.', fa: 'امروز آلمانی یاد می‌گیرم.', en: 'Today I am learning German.', de: 'Heute lerne ich Deutsch.' },
      { german: 'Wann beginnt der Kurs?', fa: 'دوره کی شروع می‌شود؟', en: 'When does the course start?', de: 'Wann beginnt der Kurs?' },
      { german: 'Kommst du mit?', fa: 'با ما می‌آیی؟', en: 'Are you coming along?', de: 'Kommst du mit?' },
    ],
    exercise: { prompt: t('کدام جمله درست است؟', 'Which sentence is correct?', 'Welcher Satz ist richtig?'), options: ['Heute ich gehe ins Kino.', 'Heute gehe ich ins Kino.', 'Gehe heute ich ins Kino.', 'Ich heute gehe ins Kino.'], answer: 1, explain: t('قید زمان جایگاه اول، فعل جایگاه دوم، فاعل سوم: Heute gehe ich ins Kino.', 'Time phrase first, verb second, subject third.', 'Zeitangabe vorn, Verb auf zwei, Subjekt auf drei.') },
    tip: t('خطای رایج فارسی‌زبان‌ها: ترجمه‌ی تحت‌اللفظی «من امروز می‌روم» به‌صورت «Ich heute gehe». فعل باید جایگاه دوم بماند.', 'Common mistake: translating word-for-word as "Ich heute gehe". The verb must stay in position two.', 'Häufiger Fehler: wörtliche Übersetzung als "Ich heute gehe". Das Verb bleibt auf Position zwei.'),
  },
  {
    id: 'a1-zeitpraep', level: 'A1',
    title: t('حروف اضافه‌ی زمانی: am, um, in', 'Prepositions of Time: am, um, in', 'Temporale Präpositionen: am, um, in'),
    summary: t('am برای روز و بخش روز، um برای ساعت، in برای ماه/فصل/مدت.', 'am for days and parts of the day, um for clock time, in for months/seasons/duration.', 'am für Tage und Tageszeiten, um für Uhrzeiten, in für Monate/Jahreszeiten/Dauer.'),
    explanation: t(
      'سه حرف اضافه‌ی زمانی پایه: «um» برای ساعت دقیق به کار می‌رود: Der Kurs beginnt um 9 Uhr. «am» برای روزهای هفته و بخش‌های روز: am Montag, am Morgen, am Abend (اما in der Nacht و mittags/abends بدون حرف اضافه). «in» برای ماه‌ها، فصل‌ها، سال‌ها و مدت‌های آینده: im Januar, im Sommer, im Jahr 2025, in einer Woche (یک هفته‌ی دیگر). توجه: «im» ادغام «in + dem» است. برای بازه‌ی زمانی از «von ... bis» استفاده کنید: von Montag bis Freitag. برای نقطه‌ی شروع «seit» (از ... تا حالا) و برای آینده «ab» (از ... به بعد). حرف اضافه‌ی «an» برای تعطیلات: an Weihnachten.',
      'Use "um" for exact clock time (um 9 Uhr), "am" for days and parts of the day (am Montag, am Abend), and "in" for months, seasons, years and future durations (im Januar, im Sommer, in einer Woche). Use von ... bis for ranges, seit for something continuing from the past, and ab for the future.',
      'Verwenden Sie "um" für Uhrzeiten (um 9 Uhr), "am" für Tage und Tageszeiten (am Montag, am Abend) und "in" für Monate, Jahreszeiten, Jahre und zukünftige Zeiträume (im Januar, im Sommer, in einer Woche). Für Zeiträume: von ... bis; seit für Vergangenes, das andauert; ab für die Zukunft.',
    ),
    examples: [
      { german: 'Der Unterricht beginnt um 18 Uhr.', fa: 'کلاس ساعت ۱۸ شروع می‌شود.', en: 'The lesson starts at 6 p.m.', de: 'Der Unterricht beginnt um 18 Uhr.' },
      { german: 'Am Freitag habe ich frei.', fa: 'جمعه تعطیلم.', en: 'On Friday I have the day off.', de: 'Am Freitag habe ich frei.' },
      { german: 'Im Sommer fahre ich nach Deutschland.', fa: 'تابستان به آلمان می‌روم.', en: 'In summer I am going to Germany.', de: 'Im Sommer fahre ich nach Deutschland.' },
    ],
    exercise: { prompt: t('جای خالی: Der Zug kommt ___ 14:30 an.', 'Fill in: The train arrives ___ 14:30.', 'Lücke: Der Zug kommt ___ 14:30 an.'), options: ['am', 'in', 'um', 'an'], answer: 2, explain: t('برای ساعت دقیق از «um» استفاده می‌شود.', 'For exact clock time use "um".', 'Für die genaue Uhrzeit steht "um".') },
    tip: t('خطای رایج: «in Montag» غلط است؛ برای روزها «am Montag».', 'Common mistake: "in Montag" is wrong; use "am Montag".', 'Häufiger Fehler: "in Montag" ist falsch; richtig: "am Montag".'),
  },
  {
    id: 'a1-zahlen', level: 'A1',
    title: t('اعداد و اعداد ترتیبی', 'Numbers and Ordinal Numbers', 'Zahlen und Ordinalzahlen'),
    summary: t('از eins تا میلیون + تاریخ‌ها و رتبه‌ها (erste, zweite ...).', 'From eins to a million + dates and ordinals (erste, zweite ...).', 'Von eins bis eine Million + Datum und Ordinalzahlen (erste, zweite ...).'),
    explanation: t(
      'اعداد ۱ تا ۱۲ را حفظ کنید: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf. از ۱۳ تا ۱۹ با پسوند «-zehn» ساخته می‌شوند: dreizehn, vierzehn ... neunzehn. اعداد ۲۰، ۳۰، ۴۰ ... با «-zig» یا «-ßig»: zwanzig, dreißig, vierzig. برای اعداد دورقمی، ابتدا رقم یکان و سپس «und» و بعد دهگان می‌آید: einundzwanzig (۲۱)، fünfundvierzig (۴۵). اعداد ۱۰۰ به بالا: hundert, tausend, eine Million. اعداد ترتیبی با «-te» (تا ۱۹) و «-ste» (از ۲۰) ساخته می‌شوند: erste, zweite, dritte, vierte, fünfte ... zwanzigste. در تاریخ‌ها: der erste Mai (اول مه)، am 3. Oktober (خوانده می‌شود am dritten Oktober).',
      'Learn 1–12 by heart: eins, zwei, drei ... zwölf. Teens add -zehn (dreizehn), tens end in -zig/-ßig (zwanzig, dreißig). Two-digit numbers are said backwards: einundzwanzig (one-and-twenty). Ordinals take -te up to 19 and -ste from 20: erste, zweite, dritte, zwanzigste. Dates: am dritten Oktober.',
      '1–12 auswendig: eins bis zwölf. Zehner: -zehn (dreizehn), -zig/-ßig (zwanzig, dreißig). Zweistellige Zahlen werden rückwärts gesprochen: einundzwanzig. Ordinalzahlen: -te bis 19, -ste ab 20: erste, zweite, dritte, zwanzigste. Datum: am dritten Oktober.',
    ),
    examples: [
      { german: 'Ich wohne in der dritten Etage.', fa: 'من در طبقه‌ی سوم زندگی می‌کنم.', en: 'I live on the third floor.', de: 'Ich wohne in der dritten Etage.' },
      { german: 'Das Buch kostet neunundzwanzig Euro.', fa: 'کتاب بیست‌ونه یورو قیمت دارد.', en: 'The book costs twenty-nine euros.', de: 'Das Buch kostet neunundzwanzig Euro.' },
      { german: 'Heute ist der erste April.', fa: 'امروز اول آوریل است.', en: 'Today is the first of April.', de: 'Heute ist der erste April.' },
    ],
    exercise: { prompt: t('عدد ۴۷ به آلمانی کدام است؟', 'Which is 47 in German?', 'Wie heißt 47 auf Deutsch?'), options: ['vierzigsieben', 'siebenundvierzig', 'vierundsiebzig', 'siebenvierzig'], answer: 1, explain: t('ابتدا یکان، بعد «und»، بعد دهگان: siebenundvierzig.', 'Units first, then und, then tens: siebenundvierzig.', 'Einer zuerst, dann und, dann Zehner: siebenundvierzig.') },
    tip: t('خطای رایج: جابه‌جا گفتن دهگان و یکان (مثل «vierzigsieben»). ترتیب همیشه یکان + und + دهگان است.', 'Common mistake: swapping tens and units. The order is always unit + und + ten.', 'Häufiger Fehler: Zehner und Einer vertauschen. Die Reihenfolge ist immer Einer + und + Zehner.'),
  },
  {
    id: 'a1-lokale-praep', level: 'A1',
    title: t('حروف اضافه‌ی مکانی: in, an, auf, neben ...', 'Local Prepositions: in, an, auf, neben ...', 'Lokale Präpositionen: in, an, auf, neben ...'),
    summary: t('کجا؟ (Wo?) — in, an, auf, neben, unter, vor, hinter, zwischen, über.', 'Where? (Wo?) — in, an, auf, neben, unter, vor, hinter, zwischen, über.', 'Wo? — in, an, auf, neben, unter, vor, hinter, zwischen, über.'),
    explanation: t(
      'برای پاسخ به «کجا؟» (Wo?) از حروف اضافه‌ی مکانی با حالت مضاف‌الیه (Dativ) استفاده می‌کنیم. «in» برای فضای بسته و شهرها/کشورها: in der Küche, in Berlin, in Deutschland. «an» برای چیزهای عمودی و لبه‌ها: an der Wand, am Bahnhof, am Fenster. «auf» برای سطوح و چیزهای باز: auf dem Tisch, auf dem Platz, auf der Straße. «neben» (کنار)، «unter» (زیر)، «vor» (جلوی)، «hinter» (پشت)، «zwischen» (بین)، «über» (بالای). حرف تعریف در Dativ: der → dem، die → der، das → dem، جمع → den (+n). ادغام‌ها: in + dem = im، in + der = in der، an + dem = am، an + der = an der. برای جهت (Wohin?) از Akkusativ استفاده می‌شود که در سطح A2 می‌آید.',
      'For "where?" (Wo?) use local prepositions with the dative. in = inside spaces/cities/countries, an = vertical surfaces and edges, auf = horizontal/open surfaces, plus neben, unter, vor, hinter, zwischen, über. Dative articles: der→dem, die→der, das→dem, plural→den (+n). Contractions: im, am.',
      'Für "Wo?" stehen lokale Präpositionen mit Dativ. in = Innenräume/Städte/Länder, an = senkrechte Flächen und Ränder, auf = waagerechte/offene Flächen, dazu neben, unter, vor, hinter, zwischen, über. Dativ-Artikel: der→dem, die→der, das→dem, Plural→den (+n). Verschmelzungen: im, am.',
    ),
    examples: [
      { german: 'Das Buch liegt auf dem Tisch.', fa: 'کتاب روی میز است.', en: 'The book is on the table.', de: 'Das Buch liegt auf dem Tisch.' },
      { german: 'Ich wohne in der Nähe vom Bahnhof.', fa: 'نزدیک ایستگاه قطار زندگی می‌کنم.', en: 'I live near the station.', de: 'Ich wohne in der Nähe vom Bahnhof.' },
      { german: 'Die Katze schläft unter dem Bett.', fa: 'گربه زیر تخت خوابیده است.', en: 'The cat is sleeping under the bed.', de: 'Die Katze schläft unter dem Bett.' },
    ],
    exercise: { prompt: t('جای خالی: Das Bild hängt ___ Wand.', 'Fill in: The picture hangs ___ wall.', 'Lücke: Das Bild hängt ___ Wand.'), options: ['auf', 'an', 'in', 'unter'], answer: 1, explain: t('برای دیوار و سطح عمودی «an» به کار می‌رود: an der Wand.', 'For a wall (vertical surface) use "an": an der Wand.', 'Für die Wand (senkrechte Fläche) steht "an": an der Wand.') },
    tip: t('خطای رایج: «auf dem Wand» غلط است؛ دیوار سطح عمودی است و «an der Wand» می‌گیرد.', 'Common mistake: "auf dem Wand" is wrong; a wall takes "an der Wand".', 'Häufiger Fehler: "auf dem Wand" ist falsch; die Wand nimmt "an der Wand".'),
  },
  {
    id: 'a1-genitiv-s', level: 'A1',
    title: t('اضافه‌ی اسمی با -s (Genitiv bei Namen)', 'Possessive -s with Names', 'Genitiv-s bei Eigennamen'),
    summary: t('Annas Buch, Papas Auto — مالکیت با آپستروف یا بدون آن.', 'Annas Buch, Papas Auto — possession with names.', 'Annas Buch, Papas Auto — Besitz mit Eigennamen.'),
    explanation: t(
      'برای نشان دادن مالکیت با نام اشخاص، در آلمانی به نام «-s» اضافه می‌شود و برخلاف انگلیسی آپستروف لازم نیست: Annas Buch (کتاب آنا)، Peters Auto (ماشین پیتر)، Goethes Faust. اگر نام به «s»، «ß» یا «z» ختم شود، آپستروف اضافه می‌شود: Hans’ Buch، Aristoteles’ Werke. برای اسم‌های معمولی (غیر از نام) از ساختار Genitiv با حرف تعریف استفاده می‌شود که در سطح A2/B1 می‌آید: das Buch meines Bruders. در گفتار روزمره اغلب «von + Dativ» جایگزین می‌شود: das Auto von Peter. توجه: -s فقط برای نام اشخاص است، نه برای همه‌ی اسم‌ها؛ «das Auto des Mannes» درست است نه «des Manns Auto» در سطح پایه.',
      'To show possession with names, add -s to the name, usually without an apostrophe: Annas Buch, Peters Auto. Names ending in -s, -ß or -z take an apostrophe: Hans’ Buch. For ordinary nouns, German uses the genitive article (das Buch meines Bruders) or colloquially von + dative.',
      'Bei Eigennamen zeigt -s den Besitz, meist ohne Apostroph: Annas Buch, Peters Auto. Namen auf -s, -ß, -z erhalten einen Apostroph: Hans’ Buch. Bei normalen Nomen nutzt man den Genitiv (das Buch meines Bruders) oder umgangssprachlich von + Dativ.',
    ),
    examples: [
      { german: 'Das ist Annas Tasche.', fa: 'این کیف آناست.', en: 'That is Anna’s bag.', de: 'Das ist Annas Tasche.' },
      { german: 'Peters Wohnung liegt im Zentrum.', fa: 'آپارتمان پیتر در مرکز شهر است.', en: 'Peter’s flat is in the centre.', de: 'Peters Wohnung liegt im Zentrum.' },
      { german: 'Ich lese Goethes Faust.', fa: 'من فاوست گوته را می‌خوانم.', en: 'I am reading Goethe’s Faust.', de: 'Ich lese Goethes Faust.' },
    ],
    exercise: { prompt: t('درست‌ترین شکل: کتابِ علی', 'Correct form: Ali’s book', 'Richtige Form: Alis Buch'), options: ['Ali’s Buch', 'Alis Buch', 'Buch Ali', 'Buch von Ali'], answer: 1, explain: t('با نام‌های ساده -s کافی است و آپستروف لازم نیست: Alis Buch.', 'With simple names -s is enough, no apostrophe: Alis Buch.', 'Bei einfachen Namen genügt -s ohne Apostroph: Alis Buch.') },
    tip: t('خطای رایج: «Ali’s Buch» به سبک انگلیسی. در آلمانی «Alis Buch» درست‌تر است.', 'Common mistake: English-style "Ali’s Buch". German prefers "Alis Buch".', 'Häufiger Fehler: englisches "Ali’s Buch". Auf Deutsch besser "Alis Buch".'),
  },
  // ═══════════════════════ A2 ═══════════════════════
  {
    id: 'a2-perfekt', level: 'A2',
    title: t('زمان گذشته‌ی نقلی (Perfekt)', 'The Perfect Tense (Perfekt)', 'Perfekt'),
    summary: t('haben/sein + Partizip II — زمان گذشته‌ی گفتاری آلمانی.', 'haben/sein + Partizip II — the spoken past tense of German.', 'haben/sein + Partizip II — die gesprochene Vergangenheit.'),
    explanation: t(
      'Perfekt رایج‌ترین زمان گذشته در زبان گفتار است. ساختار: فعل کمکی «haben» یا «sein» در جایگاه دوم + Partizip II در انتهای جمله. Ich habe Deutsch gelernt. Er ist nach Berlin gefahren. فعل کمکی «sein» را با افعال حرکتی (gehen, fahren, kommen, fliegen) و افعال تغییر وضعیت (aufstehen, einschlafen, werden, bleiben) به کار ببرید؛ بقیه با «haben». ساخت Partizip II برای افعال منظم: «ge-» + ریشه + «-t» → machen → gemacht، lernen → gelernt، arbeiten → gearbeitet. برای افعال بی‌قاعده: «ge-» + ریشه‌ی تغییرکرده + «-en» → gehen → gegangen، sprechen → gesprochen، sehen → gesehen. افعال جداشدنی: ge بین پیشوند و ریشه: aufstehen → aufgestanden. افعال جدانشدنی (be-, ver-, er-, ent-) بدون ge-: besucht, verstanden.',
      'Perfekt is the most common past tense in speech: haben/sein in position two + Partizip II at the end (Ich habe Deutsch gelernt; Er ist nach Berlin gefahren). Use sein with movement and change-of-state verbs; haben with the rest. Regular participles: ge- + stem + -t. Irregular: ge- + changed stem + -en. Separable verbs: aufgestanden. Inseparable prefixes (be-, ver-, er-, ent-) take no ge-.',
      'Perfekt ist die häufigste Vergangenheitsform in der Sprache: haben/sein auf Position zwei + Partizip II am Ende (Ich habe Deutsch gelernt; Er ist nach Berlin gefahren). sein bei Bewegung und Zustandswechsel, sonst haben. Regelmäßig: ge- + Stamm + -t. Unregelmäßig: ge- + veränderter Stamm + -en. Trennbare Verben: aufgestanden. Untrennbare Vorsilben (be-, ver-, er-, ent-) ohne ge-.',
    ),
    examples: [
      { german: 'Ich habe gestern einen Film gesehen.', fa: 'دیروز یک فیلم دیدم.', en: 'I watched a film yesterday.', de: 'Ich habe gestern einen Film gesehen.' },
      { german: 'Wir sind nach Deutschland geflogen.', fa: 'ما به آلمان پرواز کردیم.', en: 'We flew to Germany.', de: 'Wir sind nach Deutschland geflogen.' },
      { german: 'Sie ist um 7 Uhr aufgestanden.', fa: 'او ساعت ۷ بیدار شد.', en: 'She got up at 7 o’clock.', de: 'Sie ist um 7 Uhr aufgestanden.' },
    ],
    exercise: { prompt: t('جای خالی: Ich ___ einen Kaffee getrunken.', 'Fill in: I ___ drunk a coffee.', 'Lücke: Ich ___ einen Kaffee getrunken.'), options: ['bin', 'habe', 'werde', 'hat'], answer: 1, explain: t('trinken فعل حرکتی نیست، پس با haben: Ich habe getrunken.', 'trinken is not a movement verb, so it takes haben.', 'trinken ist kein Bewegungsverb, also haben.') },
    tip: t('خطای رایج: انتخاب «sein» برای همه‌ی افعال. فقط افعال حرکت و تغییر وضعیت sein می‌گیرند؛ خوردن، دیدن، خواندن haben می‌گیرند.', 'Common mistake: using sein with all verbs. Only movement and change-of-state verbs take sein.', 'Häufiger Fehler: sein bei allen Verben. Nur Bewegung und Zustandswechsel nehmen sein.'),
  },
  {
    id: 'a2-praeteritum', level: 'A2',
    title: t('زمان گذشته‌ی ساده (Präteritum)', 'The Simple Past (Präteritum)', 'Präteritum'),
    summary: t('گذشته‌ی روایی برای نوشتار و افعال sein, haben, Modalverben.', 'Narrative past for writing and for sein, haben, modal verbs.', 'Erzählvergangenheit für Schriftliches sowie sein, haben, Modalverben.'),
    explanation: t(
      'Präteritum در نوشتار رسمی، کتاب‌ها، اخبار و داستان‌ها به کار می‌رود. برای افعال منظم شناسه‌های «-te» به ریشه اضافه می‌شود: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten. افعال بی‌قاعده ریشه‌ی خود را تغییر می‌دهند: gehen → ging, sprechen → sprach, sehen → sah, essen → aß. در گفتار روزمره، Präteritum فقط برای سه فعل پرکاربرد و افعال وجهی رایج است: sein → war (ich war, du warst, er war, wir waren), haben → hatte, werden → wurde، و können → konnte, müssen → musste, wollen → wollte, dürfen → durfte, sollen → sollte. بنابراین «من در تهران بودم» در گفتار «Ich war in Teheran» است نه «Ich bin in Teheran gewesen».',
      'Präteritum is the narrative past of writing, news and stories. Regular verbs add -te to the stem (ich machte). Irregular verbs change their stem (gehen → ging). In everyday speech it is used mainly with sein → war, haben → hatte, werden → wurde and the modals konnte, musste, wollte, durfte, sollte.',
      'Das Präteritum ist die Erzählvergangenheit in Schrift, Nachrichten und Geschichten. Regelmäßige Verben: Stamm + -te (ich machte). Unregelmäßige ändern den Stamm (gehen → ging). In der Alltagssprache vor allem bei sein → war, haben → hatte, werden → wurde und den Modalverben konnte, musste, wollte, durfte, sollte.',
    ),
    examples: [
      { german: 'Als Kind spielte ich gern Fußball.', fa: 'در کودکی فوتبال بازی کردن را دوست داشتم.', en: 'As a child I liked playing football.', de: 'Als Kind spielte ich gern Fußball.' },
      { german: 'Ich war gestern nicht zu Hause.', fa: 'دیروز خانه نبودم.', en: 'I was not at home yesterday.', de: 'Ich war gestern nicht zu Hause.' },
      { german: 'Er konnte nicht kommen.', fa: 'او نتوانست بیاید.', en: 'He could not come.', de: 'Er konnte nicht kommen.' },
    ],
    exercise: { prompt: t('گذشته‌ی ساده‌ی «sein» برای «wir»:', 'Simple past of "sein" for "wir":', 'Präteritum von "sein" für "wir":'), options: ['waren', 'seid', 'wurden', 'hatten'], answer: 0, explain: t('ich war, du warst, er war, wir waren.', 'ich war, du warst, er war, wir waren.', 'ich war, du warst, er war, wir waren.') },
    tip: t('خطای رایج: استفاده‌ی زیاد از Präteritum در گفتار. در حرف زدن بگویید «Ich habe gespielt» نه «Ich spielte».', 'Common mistake: overusing Präteritum in speech. In conversation say "Ich habe gespielt", not "Ich spielte".', 'Häufiger Fehler: Präteritum zu oft in der Sprache nutzen. Sagen Sie "Ich habe gespielt" statt "Ich spielte".'),
  },
  {
    id: 'a2-dativ', level: 'A2',
    title: t('حالت مضاف‌الیه (Dativ)', 'The Dative Case (Dativ)', 'Dativ'),
    summary: t('dem/der/dem/den +n — برای مفعول غیرمستقیم و حروف اضافه‌ی خاص.', 'dem/der/dem/den +n — for indirect objects and certain prepositions.', 'dem/der/dem/den +n — für indirekte Objekte und bestimmte Präpositionen.'),
    explanation: t(
      'Dativ حالت مفعول غیرمستقیم است: شخصی که چیزی به او داده/گفته می‌شود. Ich gebe dem Kind ein Buch. Ich helfe meinem Bruder. جدول حرف تعریف معین: مذکر dem، مؤنث der، خنثی dem، جمع den. نامعین: einem, einer, einem, keinen/meinen/deinen +n. نشانه‌های فعل‌های همیشگی Dativ: helfen (کمک کردن)، danken (تشکر کردن)، gefallen (خوش آمدن)، gehören (تعلق داشتن)، schmecken (خوشمزه بودن)، passen (مناسب بودن)، antworten (پاسخ دادن)، gratulieren (تبریک گفتن). حروف اضافه‌ای که همیشه Dativ می‌گیرند: mit، nach، aus، zu، bei، seit، von، gegenüber. مثال: Ich fahre mit dem Bus. Nach der Arbeit gehe ich zu meinem Freund.',
      'Dativ marks the indirect object: the person something is given or said to (Ich gebe dem Kind ein Buch). Articles: der→dem, die→der, das→dem, plural→den (+n). Verbs that always take dative: helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren. Prepositions with dative: mit, nach, aus, zu, bei, seit, von, gegenüber.',
      'Der Dativ markiert das indirekte Objekt: Ich gebe dem Kind ein Buch. Artikel: der→dem, die→der, das→dem, Plural→den (+n). Verben mit Dativ: helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren. Präpositionen mit Dativ: mit, nach, aus, zu, bei, seit, von, gegenüber.',
    ),
    examples: [
      { german: 'Ich helfe meiner Mutter im Haushalt.', fa: 'در کارهای خانه به مادرم کمک می‌کنم.', en: 'I help my mother with the housework.', de: 'Ich helfe meiner Mutter im Haushalt.' },
      { german: 'Das Buch gefällt mir sehr.', fa: 'این کتاب خیلی به دلم می‌نشیند.', en: 'I like the book very much.', de: 'Das Buch gefällt mir sehr.' },
      { german: 'Wir fahren mit dem Zug.', fa: 'ما با قطار می‌رویم.', en: 'We travel by train.', de: 'Wir fahren mit dem Zug.' },
    ],
    exercise: { prompt: t('جای خالی: Ich danke ___ für die Hilfe. (du)', 'Fill in: I thank ___ for the help. (you, familiar)', 'Lücke: Ich danke ___ für die Hilfe. (du)'), options: ['dich', 'dir', 'du', 'dein'], answer: 1, explain: t('danken فعل Dativ است: Ich danke dir.', 'danken takes dative: Ich danke dir.', 'danken steht mit Dativ: Ich danke dir.') },
    tip: t('خطای رایج: «Ich helfe dich» غلط است؛ «Ich helfe dir» درست است چون helfen فعل Dativ است.', 'Common mistake: "Ich helfe dich" is wrong; "Ich helfe dir" is correct because helfen takes dative.', 'Häufiger Fehler: "Ich helfe dich" ist falsch; richtig ist "Ich helfe dir", da helfen Dativ verlangt.'),
  },
  {
    id: 'a2-praep-dativ', level: 'A2',
    title: t('حروف اضافه‌ی همیشه Dativ', 'Prepositions Always Taking Dative', 'Präpositionen mit Dativ'),
    summary: t('mit, nach, aus, zu, bei, seit, von, gegenüber — و ادغام‌های ihnen.', 'mit, nach, aus, zu, bei, seit, von, gegenüber — and their contractions.', 'mit, nach, aus, zu, bei, seit, von, gegenüber — und Verschmelzungen.'),
    explanation: t(
      'این هشت حرف اضافه همیشه با حالت Dativ می‌آیند و باید مانند یک لیست حفظ شوند. mit (با): mit dem Auto, mit meiner Familie. nach (به‌سوی، بعد از): nach Berlin, nach dem Essen. aus (از، اصالت): aus dem Iran, aus der Türkei. zu (به‌سوی شخص/مکان): zu dem Arzt → zum Arzt, zu der Schule → zur Schule. bei (نزدِ، هنگام): bei mir, beim Arzt. seit (از ... تا حالا): seit einem Jahr. von (از): von meinem Freund. gegenüber (روبه‌روی): gegenüber dem Bahnhof. ادغام‌های رایج: zu + dem = zum، zu + der = zur، bei + dem = beim، von + dem = vom. توجه کنید: «nach Hause» (به خانه) در مقابل «zu Hause» (در خانه).',
      'These eight prepositions always take the dative: mit, nach, aus, zu, bei, seit, von, gegenüber. Learn them as a list. Common contractions: zum (zu dem), zur (zu der), beim (bei dem), vom (von dem). Note the pair "nach Hause" (going home) vs. "zu Hause" (at home).',
      'Diese acht Präpositionen stehen immer mit Dativ: mit, nach, aus, zu, bei, seit, von, gegenüber. Bitte als Liste lernen. Häufige Verschmelzungen: zum, zur, beim, vom. Achten Sie auf "nach Hause" (Richtung) und "zu Hause" (Ort).',
    ),
    examples: [
      { german: 'Nach dem Unterricht gehe ich nach Hause.', fa: 'بعد از کلاس به خانه می‌روم.', en: 'After class I go home.', de: 'Nach dem Unterricht gehe ich nach Hause.' },
      { german: 'Ich wohne seit drei Jahren in Hamburg.', fa: 'سه سال است که در هامبورگ زندگی می‌کنم.', en: 'I have lived in Hamburg for three years.', de: 'Ich wohne seit drei Jahren in Hamburg.' },
      { german: 'Sie kommt aus einer kleinen Stadt.', fa: 'او از یک شهر کوچک می‌آید.', en: 'She comes from a small town.', de: 'Sie kommt aus einer kleinen Stadt.' },
    ],
    exercise: { prompt: t('جای خالی: Ich fahre ___ Schule.', 'Fill in: I go ___ school.', 'Lücke: Ich fahre ___ Schule.'), options: ['zu der', 'zur', 'zum', 'bei der'], answer: 1, explain: t('zu + der = zur Schule.', 'zu + der = zur Schule.', 'zu + der = zur Schule.') },
    tip: t('خطای رایج: «nach Hause» برای ماندن. برای «در خانه هستم» بگویید «Ich bin zu Hause».', 'Common mistake: using "nach Hause" for being at home. For "at home" say "zu Hause".', 'Häufiger Fehler: "nach Hause" für den Aufenthaltsort. Für "at home" sagen Sie "zu Hause".'),
  },
  {
    id: 'a2-adjektiv', level: 'A2',
    title: t('صفت پیش از اسم و صرف آن', 'Adjective Endings Before Nouns', 'Adjektivdeklination'),
    summary: t('ein guter Mann, eine gute Frau, ein gutes Kind — سه الگوی پسوند.', 'ein guter Mann, eine gute Frau, ein gutes Kind — three ending patterns.', 'ein guter Mann, eine gute Frau, ein gutes Kind — drei Endungsmuster.'),
    explanation: t(
      'وقتی صفت پیش از اسم می‌آید، پسوند می‌گیرد. سه حالت اصلی: ۱) بعد از حرف تعریف نامعین (ein/eine) در حالت فاعلی: مذکر «-er» (ein guter Mann)، مؤنث «-e» (eine gute Frau)، خنثی «-es» (ein gutes Kind). ۲) بعد از حرف تعریف معین (der/die/das): مذکر «-e» (der gute Mann)، مؤنث «-e» (die gute Frau)، خنثی «-e» (das gute Kind) — در حالت فاعلی همه «-e» می‌گیرند. ۳) بدون حرف تعریف: صفت خودش نقش حرف تعریف را می‌گیرد و پسوند قوی می‌گیرد: guter Mann, gute Frau, gutes Kind. در حالت مفعولی مذکر همیشه «-en»: einen guten Mann, den guten Mann. قاعده‌ی کلی: در Dativ و Genitiv و جمع تقریباً همیشه «-en».',
      'When an adjective stands before a noun it takes an ending. After ein: masculine -er (ein guter Mann), feminine -e, neuter -es. After der/die/das the nominative ending is always -e. With no article the adjective takes the strong ending (guter Mann, gutes Kind). Masculine accusative is always -en (einen guten Mann). In dative and plural the ending is almost always -en.',
      'Steht ein Adjektiv vor dem Nomen, bekommt es eine Endung. Nach ein: maskulin -er (ein guter Mann), feminin -e, neutrum -es. Nach der/die/das ist der Nominativ immer -e. Ohne Artikel: starke Endung (guter Mann, gutes Kind). Akkusativ maskulin immer -en (einen guten Mann). In Dativ und Plural fast immer -en.',
    ),
    examples: [
      { german: 'Das ist ein sehr schönes Zimmer.', fa: 'این یک اتاق خیلی زیباست.', en: 'This is a very nice room.', de: 'Das ist ein sehr schönes Zimmer.' },
      { german: 'Ich habe einen guten Freund in Köln.', fa: 'من یک دوست خوب در کلن دارم.', en: 'I have a good friend in Cologne.', de: 'Ich habe einen guten Freund in Köln.' },
      { german: 'Die neue Wohnung ist hell.', fa: 'آپارتمان جدید روشن است.', en: 'The new flat is bright.', de: 'Die neue Wohnung ist hell.' },
    ],
    exercise: { prompt: t('جای خالی: Ich kaufe ein ___ Auto. (neu)', 'Fill in: I am buying a ___ car. (new)', 'Lücke: Ich kaufe ein ___ Auto. (neu)'), options: ['neuer', 'neue', 'neues', 'neuen'], answer: 2, explain: t('Auto خنثی است و با ein می‌آید، پس -es: ein neues Auto.', 'Auto is neuter with ein, so -es: ein neues Auto.', 'Auto ist neutrum mit ein, also -es: ein neues Auto.') },
    tip: t('خطای رایج: «ein gute Mann» غلط است؛ مذکر با ein «-er» می‌گیرد: ein guter Mann.', 'Common mistake: "ein gute Mann" is wrong; masculine with ein takes -er: ein guter Mann.', 'Häufiger Fehler: "ein gute Mann" ist falsch; maskulin mit ein nimmt -er: ein guter Mann.'),
  },
  {
    id: 'a2-komparativ', level: 'A2',
    title: t('مقایسه‌ای و عالی (Komparativ / Superlativ)', 'Comparative and Superlative', 'Komparativ und Superlativ'),
    summary: t('größer, am größten — مقایسه‌ی صفت‌ها، با چند استثنای مهم.', 'größer, am größten — comparing adjectives, with a few key exceptions.', 'größer, am größten — Adjektive vergleichen, mit wichtigen Ausnahmen.'),
    explanation: t(
      'برای مقایسه‌ی دو چیز از Komparativ استفاده می‌کنیم: صفت + «-er» + «als» (از): Ali ist größer als Reza. برای بیان برترین از Superlativ: «am» + صفت + «-sten»: Ali ist am größten در حالت وصفی: der größte. صفت‌های تک‌هجایی اغلب Umlaut می‌گیرند: alt → älter → am ältesten، jung → jünger → am jüngsten، groß → größer → am größten، kalt → kälter. استثناهای مهم: gut → besser → am besten، viel → mehr → am meisten، gern → lieber → am liebsten، hoch → höher → am höchsten، nah → näher → am nächsten. وقتی دو چیز برابرند از «so ... wie» استفاده کنید: Er ist so groß wie ich. تفاوت: «als» فقط بعد از Komparativ و «wie» بعد از «so + صفت».',
      'Use the comparative (adjective + -er + als) to compare two things: Ali ist größer als Reza. Use the superlative (am + adjective + -sten) for the highest degree. Monosyllabic adjectives often add an umlaut (alt → älter). Learn gut → besser, viel → mehr, gern → lieber, hoch → höher. For equality use "so ... wie".',
      'Der Komparativ (Adjektiv + -er + als) vergleicht zwei Dinge: Ali ist größer als Reza. Der Superlativ (am + Adjektiv + -sten) nennt die höchste Stufe. Einsilbige Adjektive bekommen oft Umlaut (alt → älter). Merken: gut → besser, viel → mehr, gern → lieber, hoch → höher. Für Gleichheit: "so ... wie".',
    ),
    examples: [
      { german: 'Deutsch ist schwieriger als Englisch.', fa: 'آلمانی از انگلیسی سخت‌تر است.', en: 'German is more difficult than English.', de: 'Deutsch ist schwieriger als Englisch.' },
      { german: 'Dieses Restaurant ist das beste in der Stadt.', fa: 'این رستوران بهترین در شهر است.', en: 'This restaurant is the best in the city.', de: 'Dieses Restaurant ist das beste in der Stadt.' },
      { german: 'Mein Bruder ist so groß wie ich.', fa: 'برادرم به اندازه‌ی من قدبلند است.', en: 'My brother is as tall as me.', de: 'Mein Bruder ist so groß wie ich.' },
    ],
    exercise: { prompt: t('عالیِ «gut» کدام است؟', 'What is the superlative of "gut"?', 'Wie lautet der Superlativ von "gut"?'), options: ['guter', 'am gutesten', 'am besten', 'mehr gut'], answer: 2, explain: t('gut → besser → am besten.', 'gut → besser → am besten.', 'gut → besser → am besten.') },
    tip: t('خطای رایج: «besser als ich» درست است ولی «besser wie ich» غلط است؛ بعد از Komparativ همیشه «als».', 'Common mistake: "besser wie ich" is wrong; after a comparative always use "als".', 'Häufiger Fehler: "besser wie ich" ist falsch; nach dem Komparativ immer "als".'),
  },
  {
    id: 'a2-nebensatz', level: 'A2',
    title: t('جمله‌های پیرو با weil / dass', 'Subordinate Clauses with weil / dass', 'Nebensätze mit weil / dass', ''),
    summary: t('فعل صرف‌شده به انتهای جمله‌ی پیرو می‌رود.', 'The conjugated verb moves to the end of the subordinate clause.', 'Das konjugierte Verb rückt ans Ende des Nebensatzes.'),
    explanation: t(
      'در جمله‌ی پیرو (Nebensatz)، فعل صرف‌شده به انتهای جمله می‌رود. پرکاربردترین حروف ربط: «weil» (چون)، «dass» (که)، «wenn» (اگر/وقتی)، «ob» (آیا)، «obwohl» (با اینکه)، «damit» (تا اینکه). مثال: Ich lerne Deutsch, weil ich in Berlin studieren möchte. توجه کنید که Comma پیش از جمله‌ی پیرو می‌آید و فعل کمکی/وجهی در انتها بعد از فعل اصلی قرار می‌گیرد. اگر جمله‌ی پیرو اول بیاید، جمله‌ی اصلی با فعل آغاز می‌شود: Weil ich krank bin, bleibe ich zu Hause. تفاوت مهم: «weil» علت را بیان می‌کند و «deshalb» نتیجه را، ولی در جمله‌ی با «deshalb» ترتیب کلمات عوض می‌شود (فعل بعد از deshalb می‌آید).',
      'In a subordinate clause the conjugated verb goes to the end. Common conjunctions: weil (because), dass (that), wenn (if/when), ob (whether), obwohl (although), damit (so that). Example: Ich lerne Deutsch, weil ich in Berlin studieren möchte. If the subordinate clause comes first, the main clause starts with its verb.',
      'Im Nebensatz steht das konjugierte Verb am Ende. Häufige Konjunktionen: weil, dass, wenn, ob, obwohl, damit. Beispiel: Ich lerne Deutsch, weil ich in Berlin studieren möchte. Steht der Nebensatz vorn, beginnt der Hauptsatz mit dem Verb.',
    ),
    examples: [
      { german: 'Ich komme später, weil ich noch arbeite.', fa: 'دیر می‌آیم چون هنوز کار می‌کنم.', en: 'I’ll be late because I’m still working.', de: 'Ich komme später, weil ich noch arbeite.' },
      { german: 'Ich weiß, dass du Deutsch lernst.', fa: 'می‌دانم که آلمانی یاد می‌گیری.', en: 'I know that you are learning German.', de: 'Ich weiß, dass du Deutsch lernst.' },
      { german: 'Wenn du Zeit hast, ruf mich an.', fa: 'اگر وقت داشتی به من زنگ بزن.', en: 'If you have time, call me.', de: 'Wenn du Zeit hast, ruf mich an.' },
    ],
    exercise: { prompt: t('کدام جمله درست است؟', 'Which sentence is correct?', 'Welcher Satz ist richtig?'), options: ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil ich bin krank.', 'Weil ich krank bin, ich bleibe zu Hause.', 'Ich bleibe zu Hause weil, ich krank bin.'], answer: 0, explain: t('در جمله‌ی پیرو فعل به انتها می‌رود: ...weil ich krank bin.', 'In a subordinate clause the verb goes last: ...weil ich krank bin.', 'Im Nebensatz steht das Verb am Ende: ...weil ich krank bin.') },
    tip: t('خطای رایج: «weil ich bin krank» — ترجمه‌ی فارسی‌وار. فعل باید انتهای جمله‌ی پیرو بیاید.', 'Common mistake: "weil ich bin krank" — word-for-word translation. The verb belongs at the end.', 'Häufiger Fehler: "weil ich bin krank" – wörtliche Übersetzung. Das Verb gehört ans Ende.'),
  },
  {
    id: 'a2-trennbar', level: 'A2',
    title: t('فعل‌های جداشدنی (Trennbare Verben)', 'Separable Verbs (Trennbare Verben)', 'Trennbare Verben'),
    summary: t('aufstehen → ich stehe ... auf — پیشوند به انتهای جمله می‌رود.', 'aufstehen → ich stehe ... auf — the prefix jumps to the end.', 'aufstehen → ich stehe ... auf — die Vorsilbe springt ans Ende.'),
    explanation: t(
      'بسیاری از افعال آلمانی پیشوند دارند: auf-، an-، aus-، ein-، mit-، zu-، ab-، vor-، fern-، zurück-، statt-. این پیشوندها در جمله‌ی حال و گذشته‌ی ساده جدا می‌شوند و به انتهای جمله می‌روند: aufstehen → Ich stehe um 7 Uhr auf. einkaufen → Wir kaufen im Supermarkt ein. mitkommen → Kommst du mit? در Partizip II پیشوند جدا نمی‌شود بلکه «ge» بین پیشوند و ریشه می‌آید: aufgestanden, eingekauft. فعل‌های با پیشوندهای جدانشدنی (be-، ver-، er-، ent-، ge-، zer-) هرگز جدا نمی‌شوند و در Partizip II «ge-» نمی‌گیرند: besuchen → Ich besuche dich. / Ich habe dich besucht. برای یادگیری، پیشوند را با تأکید بخوانید و جمله را بلند تمرین کنید.',
      'Many verbs have prefixes (auf-, an-, aus-, ein-, mit-, zu-, ab-, vor-...) which separate in the present and simple past and move to the end of the sentence: Ich stehe um 7 Uhr auf. In the participle ge- is inserted between prefix and stem: aufgestanden. Inseparable prefixes (be-, ver-, er-, ent-, zer-) never separate and take no ge-.',
      'Viele Verben haben Vorsilben (auf-, an-, aus-, ein-, mit-, zu-, ab-, vor- ...), die im Präsens und Präteritum abgetrennt ans Satzende wandern: Ich stehe um 7 Uhr auf. Im Partizip steht ge- zwischen Vorsilbe und Stamm: aufgestanden. Untrennbare Vorsilben (be-, ver-, er-, ent-, zer-) trennen nie und erhalten kein ge-.',
    ),
    examples: [
      { german: 'Ich stehe jeden Morgen um sechs Uhr auf.', fa: 'هر صبح ساعت شش بیدار می‌شوم.', en: 'I get up at six every morning.', de: 'Ich stehe jeden Morgen um sechs Uhr auf.' },
      { german: 'Wir kaufen samstags ein.', fa: 'ما شنبه‌ها خرید می‌کنیم.', en: 'We go shopping on Saturdays.', de: 'Wir kaufen samstags ein.' },
      { german: 'Wann fängt der Kurs an?', fa: 'دوره کی شروع می‌شود؟', en: 'When does the course start?', de: 'Wann fängt der Kurs an?' },
    ],
    exercise: { prompt: t('جای خالی: Ich ___ heute um 6 Uhr ___. (aufstehen)', 'Fill in: I ___ ___ at 6 today. (aufstehen)', 'Lücke: Ich ___ heute um 6 Uhr ___. (aufstehen)'), options: ['stehe / auf', 'aufstehe / —', 'auf / stehe', 'stehe / ein'], answer: 0, explain: t('پیشوند «auf» به انتهای جمله می‌رود: Ich stehe ... auf.', 'The prefix "auf" moves to the end: Ich stehe ... auf.', 'Die Vorsilbe "auf" geht ans Ende: Ich stehe ... auf.') },
    tip: t('خطای رایج: گفتن «Ich aufstehe um 6 Uhr». در جمله‌ی خبری پیشوند جدا می‌شود.', 'Common mistake: "Ich aufstehe um 6 Uhr". In a statement the prefix separates.', 'Häufiger Fehler: "Ich aufstehe um 6 Uhr". Im Aussagesatz trennt sich die Vorsilbe.'),
  },
  {
    id: 'a2-wechselpraep', level: 'A2',
    title: t('حروف اضافه‌ی دوحالته (Wechselpräpositionen)', 'Two-Way Prepositions (Wechselpräpositionen)', 'Wechselpräpositionen'),
    summary: t('in, an, auf, neben, unter, vor, hinter, zwischen, über + Dativ (کجا) یا Akkusativ (کجا/به کجا).', 'in, an, auf ... + dative (where) or accusative (where to).', 'in, an, auf ... + Dativ (wo) oder Akkusativ (wohin).'),
    explanation: t(
      'نُه حرف اضافه‌ی «دوحالته» می‌توانند هم Dativ هم Akkusativ بگیرند: in، an، auf، neben، unter، vor، hinter، zwischen، über. قاعده‌ی طلایی: اگر جمله به «کجا؟» (Wo? — مکان ثابت) پاسخ دهد، Dativ؛ اگر به «به کجا؟» (Wohin? — جهت و حرکت) پاسخ دهد، Akkusativ. مقایسه: Ich bin in der Schule (Dativ) / Ich gehe in die Schule (Akkusativ). Das Buch liegt auf dem Tisch (Dativ) / Ich lege das Buch auf den Tisch (Akkusativ). فعل‌های جفت‌مهم همراه این حروف: liegen/legen، stehen/stellen، sitzen/setzen، hängen/hängen. حروف اضافه‌ی مکانی که همیشه Dativ یا همیشه Akkusativ هستند (مثل mit، zu، durch، für، ohne، gegen) در این گروه نیستند.',
      'Nine prepositions can take either dative or accusative: in, an, auf, neben, unter, vor, hinter, zwischen, über. Golden rule: dative for a fixed location (Wo?), accusative for movement or direction (Wohin?). Compare: Ich bin in der Schule / Ich gehe in die Schule. Key verb pairs: liegen/legen, stehen/stellen, sitzen/setzen.',
      'Neun Präpositionen stehen mit Dativ oder Akkusativ: in, an, auf, neben, unter, vor, hinter, zwischen, über. Goldene Regel: Dativ bei festem Ort (Wo?), Akkusativ bei Bewegung/Richtung (Wohin?). Vgl.: Ich bin in der Schule / Ich gehe in die Schule. Wichtige Verbpaare: liegen/legen, stehen/stellen, sitzen/setzen.',
    ),
    examples: [
      { german: 'Ich hänge das Bild an die Wand.', fa: 'تصویر را به دیوار می‌آویزم.', en: 'I hang the picture on the wall.', de: 'Ich hänge das Bild an die Wand.' },
      { german: 'Das Bild hängt an der Wand.', fa: 'تصویر روی دیوار است.', en: 'The picture hangs on the wall.', de: 'Das Bild hängt an der Wand.' },
      { german: 'Wir gehen in den Park.', fa: 'ما به پارک می‌رویم.', en: 'We are going to the park.', de: 'Wir gehen in den Park.' },
    ],
    exercise: { prompt: t('جای خالی: Ich lege das Buch auf ___ Tisch. (Akkusativ)', 'Fill in: I put the book on the table. (accusative)', 'Lücke: Ich lege das Buch auf ___ Tisch. (Akkusativ)'), options: ['dem', 'der', 'den', 'das'], answer: 2, explain: t('lege نشانه‌ی حرکت است و «Tisch» مذکر است: auf den Tisch.', 'legen shows movement and Tisch is masculine: auf den Tisch.', 'legen zeigt Bewegung, Tisch ist maskulin: auf den Tisch.') },
    tip: t('خطای رایج: استفاده‌ی همیشگی از Akkusativ. برای «کجا بودن» (liegen, stehen) همیشه Dativ.', 'Common mistake: always using accusative. For being somewhere (liegen, stehen) always use dative.', 'Häufiger Fehler: immer Akkusativ. Für den Ort (liegen, stehen) immer Dativ.'),
  },
  {
    id: 'a2-reflexiv', level: 'A2',
    title: t('فعل‌های انعکاسی (Reflexive Verben)', 'Reflexive Verbs', 'Reflexive Verben'),
    summary: t('sich freuen, sich waschen, sich interessieren — ضمیر انعکاسی و حالت آن.', 'sich freuen, sich waschen, sich interessieren — reflexive pronouns and case.', 'sich freuen, sich waschen, sich interessieren – Reflexivpronomen und Kasus.'),
    explanation: t(
      'فعل انعکاسی فعلی است که مفعول آن به فاعل برمی‌گردد. ضمایر انعکاسی در Akkusativ: mich، dich، sich، uns، euch، sich. در Dativ: mir، dir، sich، uns، euch، sich. مثال: Ich wasche mich (Akk). Ich wasche mir die Hände (Dat — چون مفعول دیگر داریم). فعل‌های انعکاسی پرکاربرد در A2: sich freuen (خوشحال بودن): Ich freue mich auf das Wochenende. sich interessieren für (علاقه داشتن): Ich interessiere mich für Kunst. sich erinnern an (به یاد آوردن)، sich treffen mit (ملاقات کردن)، sich beeilen (عجله کردن)، sich fühlen (احساس کردن)، sich vorstellen (تصور کردن/معرفی کردن). حرف اضافه‌ی این فعل‌ها را همراه خود فعل حفظ کنید.',
      'A reflexive verb reflects the action back on the subject. Accusative pronouns: mich, dich, sich, uns, euch, sich; dative: mir, dir, sich, uns, euch, sich. Key A2 verbs: sich freuen (auf), sich interessieren (für), sich erinnern (an), sich treffen (mit), sich beeilen, sich fühlen, sich vorstellen. Learn each verb with its preposition.',
      'Ein reflexives Verb bezieht die Handlung auf das Subjekt zurück. Akkusativ: mich, dich, sich, uns, euch, sich; Dativ: mir, dir, sich, uns, euch, sich. Wichtige A2-Verben: sich freuen (auf), sich interessieren (für), sich erinnern (an), sich treffen (mit), sich beeilen, sich fühlen, sich vorstellen. Jedes Verb mit Präposition lernen.',
    ),
    examples: [
      { german: 'Ich freue mich auf deinen Besuch.', fa: 'منتظر دیدارت هستم و خوشحالم.', en: 'I am looking forward to your visit.', de: 'Ich freue mich auf deinen Besuch.' },
      { german: 'Wir treffen uns um acht Uhr.', fa: 'ساعت هشت همدیگر را می‌بینیم.', en: 'We’ll meet at eight.', de: 'Wir treffen uns um acht Uhr.' },
      { german: 'Beeil dich, wir sind spät dran!', fa: 'عجله کن، دیرمان است!', en: 'Hurry up, we’re late!', de: 'Beeil dich, wir sind spät dran!' },
    ],
    exercise: { prompt: t('جای خالی: Ich interessiere ___ für Musik.', 'Fill in: I am interested ___ music.', 'Lücke: Ich interessiere ___ für Musik.'), options: ['mich', 'mir', 'dich', 'sich'], answer: 0, explain: t('sich interessieren für با Akkusativ: mich.', 'sich interessieren für takes the accusative: mich.', 'sich interessieren für steht mit Akkusativ: mich.') },
    tip: t('خطای رایج: حذف ضمیر انعکاسی. «Ich freue auf dich» غلط است؛ «Ich freue mich auf dich».', 'Common mistake: omitting the reflexive pronoun. Say "Ich freue mich auf dich".', 'Häufiger Fehler: das Reflexivpronomen weglassen. Richtig: "Ich freue mich auf dich".'),
  },
  {
    id: 'a2-verb-mit-praep', level: 'A2',
    title: t('فعل‌های همراه با حرف اضافه', 'Verbs with Fixed Prepositions', 'Verben mit festen Präpositionen'),
    summary: t('warten auf, denken an, sprechen über — هر فعل با حرف اضافه و حالتی خاص.', 'warten auf, denken an, sprechen über — each verb with its own preposition and case.', 'warten auf, denken an, sprechen über – jedes Verb mit eigener Präposition und Kasus.'),
    explanation: t(
      'بسیاری از فعل‌های آلمانی با یک حرف اضافه‌ی ثابت و حالت خاص به کار می‌روند و این ترکیب را باید به‌صورت یک واحد حفظ کرد. پرکاربردترین‌ها: warten auf + Akkusativ (منتظر بودن)، denken an + Akkusativ (فکر کردن به)، sprechen über + Akkusativ (صحبت کردن درباره)، sich freuen über (خوشحال بودن از چیزی که اتفاق افتاده) در مقابل sich freuen auf (منتظر چیزی بودن)، bitten um + Akkusativ (درخواست کردن)، fragen nach + Dativ (پرسیدن درباره)، helfen bei + Dativ (کمک کردن در)، sich interessieren für + Akkusativ، teilnehmen an + Dativ (شرکت کردن در)، träumen von + Dativ (خواب دیدن از). برای پرسیدن درباره‌ی اشخاص/چیزها از ترکیب «حرف اضافه + wo(r)-» استفاده کنید: Worauf wartest du? — Auf den Bus.',
      'Many German verbs are used with a fixed preposition and case and must be learned as a unit: warten auf + acc, denken an + acc, sprechen über + acc, sich freuen über/auf, bitten um + acc, fragen nach + dat, helfen bei + dat, teilnehmen an + dat, träumen von + dat. Ask about things with wo(r)- + preposition: Worauf wartest du?',
      'Viele deutsche Verben stehen mit fester Präposition und Kasus und werden als Einheit gelernt: warten auf + Akk, denken an + Akk, sprechen über + Akk, sich freuen über/auf, bitten um + Akk, fragen nach + Dat, helfen bei + Dat, teilnehmen an + Dat, träumen von + Dat. Nachfragen mit wo(r)-: Worauf wartest du?',
    ),
    examples: [
      { german: 'Ich warte auf den Bus.', fa: 'منتظر اتوبوس هستم.', en: 'I am waiting for the bus.', de: 'Ich warte auf den Bus.' },
      { german: 'Er denkt oft an seine Familie.', fa: 'او اغلب به خانواده‌اش فکر می‌کند.', en: 'He often thinks of his family.', de: 'Er denkt oft an seine Familie.' },
      { german: 'Wir sprechen über die Prüfung.', fa: 'ما درباره‌ی آزمون صحبت می‌کنیم.', en: 'We are talking about the exam.', de: 'Wir sprechen über die Prüfung.' },
    ],
    exercise: { prompt: t('جای خالی: Ich freue mich ___ das Wochenende.', 'Fill in: I am looking forward ___ the weekend.', 'Lücke: Ich freue mich ___ das Wochenende.'), options: ['über', 'auf', 'an', 'für'], answer: 1, explain: t('«sich freuen auf» برای چیز آینده: منتظر بودن.', '"sich freuen auf" is for something in the future.', '"sich freuen auf" bezieht sich auf Zukünftiges.') },
    tip: t('خطای رایج: ترجمه‌ی حرف اضافه از فارسی. «فکر کردن به» می‌شود «denken an»، نه «denken in».', 'Common mistake: translating the preposition from Persian. "Think about" is "denken an", not "denken in".', 'Häufiger Fehler: Präposition wörtlich übersetzen. "denken an", nicht "denken in".'),
  },
  {
    id: 'a2-konj2', level: 'A2',
    title: t('وجه شرطی (Konjunktiv II) در درخواست‌ها و آرزوها', 'Subjunctive II (Konjunktiv II) for Requests and Wishes', 'Konjunktiv II für Wünsche und Bitten'),
    summary: t('würde, könnte, hätte, wäre — مؤدبانه سخن گفتن.', 'würde, könnte, hätte, wäre — speaking politely.', 'würde, könnte, hätte, wäre – höflich sprechen.'),
    explanation: t(
      'Konjunktiv II برای بیان خواسته‌ی مؤدبانه، آرزو، شرط غیرواقعی یا پیشنهاد به کار می‌رود. پرکاربردترین شکل‌ها: würde + مصدر (Ich würde gern nach Deutschland fahren)، könnte (Könnten Sie mir helfen?)، hätte (Ich hätte gern einen Kaffee)، wäre (Wenn ich Zeit hätte, wäre ich gekommen)، sollte (Du solltest mehr lernen)، müsste. ساخت منظم: würde + Infinitiv در انتها؛ اما sein → wäre، haben → hätte، können → könnte، müssen → müsste، dürfen → dürfte، sollen → sollte، wollen → wollte، mögen → möchte. «möchte» عملاً پرکاربردترین فعل A1/A2 برای سفارش و خواسته است: Ich möchte ein Ticket kaufen. کاربردهای اصلی: درخواست مؤدبانه (Würden Sie bitte das Fenster öffnen?)، پیشنهاد (Wir könnten ins Kino gehen)، آرزو (Ich hätte so gern mehr Zeit).',
      'Konjunktiv II expresses polite requests, wishes, hypothetical conditions and suggestions. Use würde + infinitive (Ich würde gern fahren), or the special forms könnte, hätte, wäre, sollte, müsste, dürfte, möchte. Main uses: polite requests (Würden Sie bitte ...?), suggestions (Wir könnten ...), wishes (Ich hätte gern ...).',
      'Der Konjunktiv II drückt höfliche Bitten, Wünsche, irreale Bedingungen und Vorschläge aus. Formen: würde + Infinitiv, oder könnte, hätte, wäre, sollte, müsste, dürfte, möchte. Hauptfunktionen: höfliche Bitte (Würden Sie bitte ...?), Vorschlag (Wir könnten ...), Wunsch (Ich hätte gern ...).',
    ),
    examples: [
      { german: 'Könnten Sie mir bitte helfen?', fa: 'لطفاً می‌توانید به من کمک کنید؟', en: 'Could you please help me?', de: 'Könnten Sie mir bitte helfen?' },
      { german: 'Ich hätte gern ein Glas Wasser.', fa: 'یک لیوان آب می‌خواستم، لطفاً.', en: 'I would like a glass of water.', de: 'Ich hätte gern ein Glas Wasser.' },
      { german: 'Wenn ich Geld hätte, würde ich reisen.', fa: 'اگر پول داشتم، سفر می‌کردم.', en: 'If I had money, I would travel.', de: 'Wenn ich Geld hätte, würde ich reisen.' },
    ],
    exercise: { prompt: t('مؤدبانه‌ترین شکل درخواست کدام است؟', 'Which is the most polite request?', 'Welche Bitte ist am höflichsten?'), options: ['Öffne das Fenster!', 'Kannst du das Fenster öffnen?', 'Würden Sie bitte das Fenster öffnen?', 'Du öffnest das Fenster.'], answer: 2, explain: t('würden + bitte مؤدبانه‌ترین شکل است.', '"würden + bitte" is the politest form.', '"würden + bitte" ist die höflichste Form.') },
    tip: t('خطای رایج: استفاده‌ی مستقیم از امر (Mach!) با افراد غریبه. در محیط رسمی «Würden Sie ...» یا «Könnten Sie ...».', 'Common mistake: using the imperative with strangers. In formal settings use "Würden Sie ..." or "Könnten Sie ...".', 'Häufiger Fehler: Imperativ gegenüber Fremden. Formell: "Würden Sie ..." oder "Könnten Sie ...".'),
  },
  {
    id: 'a2-funktionsverben', level: 'A2',
    title: t('اسم‌های کاربردی و ترکیب فعل + اسم', 'Nouns and Verb + Noun Combinations', 'Nominalisierungen und Verb-Nomen-Kombinationen'),
    summary: t('eine Entscheidung treffen, Spaß haben, Urlaub machen — ترکیب‌های رایج A2.', 'eine Entscheidung treffen, Spaß haben, Urlaub machen — common A2 combinations.', 'eine Entscheidung treffen, Spaß haben, Urlaub machen – häufige Kombinationen.'),
    explanation: t(
      'در آلمانی بسیاری از کارها با ترکیب «فعل عمومی + اسم» بیان می‌شوند و نه با یک فعل خاص. این ترکیب‌ها را باید به‌صورت کلی حفظ کرد: eine Entscheidung treffen (تصمیم گرفتن)، eine Frage stellen (سؤال پرسیدن)، Spaß haben (خوش گذشتن)، Urlaub machen (به تعطیلات رفتن)، Sport machen / treiben (ورزش کردن)، Hausaufgaben machen (تکلیف انجام دادن)، einen Termin vereinbaren (وقت گرفتن)، eine Prüfung machen / ablegen (آزمون دادن)، einen Antrag stellen (درخواست دادن)، Rücksicht nehmen auf (توجه کردن به). فعل‌های عمومی پرکاربرد: machen، nehmen، haben، geben، treffen، stellen، halten. توجه کنید که مصدری که به‌صورت اسم به کار می‌رود با حرف بزرگ و بدون حرف تعریف می‌آید: das Essen, das Lesen, das Schwimmen — و همیشه خنثی است.',
      'German often expresses actions as a generic verb + noun: eine Entscheidung treffen, eine Frage stellen, Spaß haben, Urlaub machen, Sport treiben, einen Termin vereinbaren, eine Prüfung ablegen, einen Antrag stellen. Learn these as whole chunks. Nominalised infinitives (das Essen, das Lesen) are always capitalised and neuter.',
      'Deutsch drückt Handlungen oft als allgemeines Verb + Nomen aus: eine Entscheidung treffen, eine Frage stellen, Spaß haben, Urlaub machen, Sport treiben, einen Termin vereinbaren, eine Prüfung ablegen, einen Antrag stellen. Diese Kombinationen als Ganzes lernen. Substantivierte Infinitive (das Essen, das Lesen) sind stets groß und neutrum.',
    ),
    examples: [
      { german: 'Ich muss morgen eine Entscheidung treffen.', fa: 'فردا باید تصمیمی بگیرم.', en: 'I have to make a decision tomorrow.', de: 'Ich muss morgen eine Entscheidung treffen.' },
      { german: 'Wir machen im Sommer Urlaub in Italien.', fa: 'تابستان در ایتالیا به تعطیلات می‌رویم.', en: 'We are going on holiday to Italy in summer.', de: 'Wir machen im Sommer Urlaub in Italien.' },
      { german: 'Kannst du mir eine Frage beantworten?', fa: 'می‌توانی به سؤالم پاسخ بدهی؟', en: 'Can you answer a question for me?', de: 'Kannst du mir eine Frage beantworten?' },
    ],
    exercise: { prompt: t('کدام ترکیب درست است؟', 'Which combination is correct?', 'Welche Kombination ist richtig?'), options: ['eine Entscheidung machen', 'eine Entscheidung treffen', 'eine Entscheidung nehmen', 'eine Entscheidung stellen'], answer: 1, explain: t('تصمیم گرفتن = eine Entscheidung treffen.', 'To make a decision = eine Entscheidung treffen.', 'Eine Entscheidung treffen ist korrekt.') },
    tip: t('خطای رایج: «Entscheidung machen». ترکیب درست «treffen» است.', 'Common mistake: "Entscheidung machen". The correct verb is "treffen".', 'Häufiger Fehler: "Entscheidung machen". Richtig ist "treffen".'),
  },
  {
    id: 'a2-partikeln', level: 'A2',
    title: t('قیدهای تأکیدی: schon, noch, erst, nur', 'Focus Particles: schon, noch, erst, nur', 'Abtönungspartikeln: schon, noch, erst, nur'),
    summary: t('schon, noch, erst, nur — معنا را دقیق و طبیعی می‌کنند.', 'schon, noch, erst, nur — they sharpen the meaning and make speech natural.', 'schon, noch, erst, nur – sie schärfen die Bedeutung und machen die Sprache natürlich.'),
    explanation: t(
      'این چهار کلمه‌ی کوچک معنا را ظریفانه تغییر می‌دهند و در فارسی معادل دقیق ندارند. «schon» (قبلاً، تا حالا، دیگر): Ich habe das schon gesehen (قبلاً دیده‌ام). «noch» (هنوز، باز هم): Ich arbeite noch (هنوز کار می‌کنم)؛ «noch nicht» (هنوز نه)، «noch mal» (دوباره). «erst» (فقط، تازه): Ich bin erst seit zwei Wochen hier (تازه دو هفته است اینجا هستم)؛ Er kommt erst um 9 (تازه ساعت ۹ می‌آید — دیرتر از حد انتظار). «nur» (فقط): Ich habe nur zehn Euro. تفاوت «erst» و «nur» مهم است: «erst» انتظار زمانی/عددی را برعکس می‌کند، «nur» محدودیت مقدار را نشان می‌دهد. این کلمات معمولاً جایگاه میان فعل و مفعول‌های دیگر (Mittelfeld) را می‌گیرند و با آنها لحن جمله تغییر می‌کند.',
      'These small words fine-tune meaning: schon (already), noch (still/yet), noch nicht (not yet), erst (only/just, later than expected), nur (only, limited amount). "erst" reverses an expectation of time or number, while "nur" shows a limitation. They typically sit in the middle field between the verb and other elements.',
      'Diese kleinen Wörter verändern die Bedeutung fein: schon (bereits), noch (immer noch), noch nicht, erst (später als erwartet), nur (begrenzt). "erst" kehrt eine Erwartung bei Zeit oder Zahl um, "nur" zeigt eine Begrenzung. Sie stehen meist im Mittelfeld zwischen Verb und anderen Satzgliedern.',
    ),
    examples: [
      { german: 'Ich habe das schon gesehen.', fa: 'من قبلاً این را دیده‌ام.', en: 'I have already seen that.', de: 'Ich habe das schon gesehen.' },
      { german: 'Er ist noch nicht fertig.', fa: 'او هنوز تمام نکرده است.', en: 'He is not finished yet.', de: 'Er ist noch nicht fertig.' },
      { german: 'Die Prüfung ist erst im Juli.', fa: 'آزمون تازه در ماه ژوئیه است.', en: 'The exam is only in July.', de: 'Die Prüfung ist erst im Juli.' },
    ],
    exercise: { prompt: t('جای خالی: Ich bin ___ zwei Monate in Berlin. (تازه)', 'Fill in: I have been in Berlin ___ two months. (only, so far)', 'Lücke: Ich bin ___ zwei Monate in Berlin. (erst)'), options: ['nur', 'schon', 'erst', 'noch'], answer: 2, explain: t('«erst» نشان می‌دهد مدت زمان کمتر از حد انتظار است.', '"erst" shows the duration is shorter than expected.', '"erst" zeigt eine kürzere Dauer als erwartet.') },
    tip: t('خطای رایج: حذف این کلمات. در فارسی «فقط» و «تازه» را می‌گذاریم اما در آلمانی جمله بدون آنها رسمی و خشک می‌شود.', 'Common mistake: dropping these words. Without them German sounds stiff.', 'Häufiger Fehler: diese Wörter weglassen. Ohne sie wirkt Deutsch steif.'),
  },
  // ═══════════════════════ B1 ═══════════════════════
  {
    id: 'b1-passiv', level: 'B1',
    title: t('وجه مجهول (Passiv) در زمان حال و گذشته', 'The Passive Voice (Passiv)', 'Das Passiv'),
    summary: t('werden + Partizip II — تمرکز بر عمل و نتیجه، نه فاعل.', 'werden + Partizip II — focus on the action and result, not the agent.', 'werden + Partizip II – Fokus auf Handlung und Ergebnis.'),
    explanation: t(
      'در آلمانی وجه مجهول با فعل کمکی «werden» + Partizip II ساخته می‌شود: Das Haus wird gebaut (خانه ساخته می‌شود). زمان‌های مختلف: حال: wird gemacht؛ گذشته‌ی ساده: wurde gemacht؛ Perfekt: ist gemacht worden (نه geworden!)؛ آینده: wird gemacht werden. اگر بخواهیم فاعل (انجام‌دهنده) را بیاوریم از «von + Dativ» استفاده می‌کنیم: Das Buch wurde von Goethe geschrieben. کاربردها: متن‌های علمی، اخبار، دستورالعمل‌ها، فرآیندها. جمله‌های بی‌فاعل با «es»: Es wird viel gelacht. در جمله‌ی مجهول، مفعول Akkusativ قدیمی به فاعل تبدیل می‌شود و فعل با آن مطابقت می‌کند: Die Briefe werden geschrieben. نکته‌ی مهم: فعل‌های ناگذر (intransitive) هم می‌توانند مجهول بی‌فاعل بسازند: Hier wird getanzt.',
      'The passive is formed with werden + Partizip II: Das Haus wird gebaut. Tenses: present wird gemacht, simple past wurde gemacht, perfect ist gemacht worden, future wird gemacht werden. The agent is introduced with von + dative. Passive is typical of scientific texts, news, instructions and processes. Agentless sentences use "es wird": Es wird viel gelacht.',
      'Das Passiv wird mit werden + Partizip II gebildet: Das Haus wird gebaut. Zeiten: Präsens wird gemacht, Präteritum wurde gemacht, Perfekt ist gemacht worden, Futur wird gemacht werden. Der Handelnde wird mit von + Dativ genannt. Typisch für Wissenschaft, Nachrichten, Anleitungen. Ohne Handelnden: "es wird" – Es wird viel gelacht.',
    ),
    examples: [
      { german: 'Die Briefe werden jeden Morgen gebracht.', fa: 'نامه‌ها هر صبح آورده می‌شوند.', en: 'The letters are delivered every morning.', de: 'Die Briefe werden jeden Morgen gebracht.' },
      { german: 'Das Buch wurde von einem berühmten Autor geschrieben.', fa: 'کتاب توسط یک نویسنده‌ی مشهور نوشته شد.', en: 'The book was written by a famous author.', de: 'Das Buch wurde von einem berühmten Autor geschrieben.' },
      { german: 'In der Schule wird viel gelernt.', fa: 'در مدرسه زیاد یاد گرفته می‌شود.', en: 'A lot is learned at school.', de: 'In der Schule wird viel gelernt.' },
    ],
    exercise: { prompt: t('مجهولِ «Man baut ein neues Krankenhaus» کدام است؟', 'Which is the passive of "Man baut ein neues Krankenhaus"?', 'Welches ist das Passiv von "Man baut ein neues Krankenhaus"?'), options: ['Ein neues Krankenhaus wird gebaut.', 'Ein neues Krankenhaus wurde gebaut worden.', 'Ein neues Krankenhaus ist bauen.', 'Man wird ein neues Krankenhaus bauen.'], answer: 0, explain: t('حال مجهول: wird + Partizip II = wird gebaut.', 'Present passive: wird + Partizip II = wird gebaut.', 'Präsens Passiv: wird + Partizip II = wird gebaut.') },
    tip: t('خطای رایج: «Das Haus wird bauen» به‌جای «wird gebaut». بدون Partizip II مجهول ساخته نمی‌شود.', 'Common mistake: "Das Haus wird bauen" instead of "wird gebaut". You need the participle.', 'Häufiger Fehler: "Das Haus wird bauen" statt "wird gebaut". Ohne Partizip II kein Passiv.'),
  },
  {
    id: 'b1-konj2-vergangenheit', level: 'B1',
    title: t('وجه شرطی گذشته (Konjunktiv II der Vergangenheit)', 'Past Subjunctive II', 'Konjunktiv II der Vergangenheit'),
    summary: t('hätte/wäre + Partizip II — آرزوها و شرط‌های غیرواقعی در گذشته.', 'hätte/wäre + Partizip II — unreal wishes and conditions in the past.', 'hätte/wäre + Partizip II – irreale Wünsche und Bedingungen in der Vergangenheit.'),
    explanation: t(
      'برای بیان شرط یا آرزوی غیرواقعی در گذشته از «hätte/wäre» + Partizip II استفاده می‌شود: Wenn ich Zeit gehabt hätte, wäre ich gekommen (اگر وقت داشتم، آمده بودم). ساختار: جمله‌ی wenn با hätte/wäre در انتها + جمله‌ی اصلی با hätte/wäre در جایگاه دوم + Partizip II در انتها. مثال دیگر: Ich hätte mehr lernen sollen (باید بیشتر یاد می‌گرفتم — اما نگرفتم). برای فعل‌های وجهی: hätte + Infinitiv + Partizip II فعل وجهی: hätte kommen können, hätte gehen müssen. کاربرد: پشیمانی، انتقاد، پیشنهاد درباره‌ی گذشته: Das hättest du sagen sollen! تفاوت با Konjunktiv II حال: «Wenn ich Zeit hätte, käme ich» (حال) در مقابل «Wenn ich Zeit gehabt hätte, wäre ich gekommen» (گذشته). در فارسی با «اگر ... می‌کردم» ترجمه می‌شود.',
      'For unreal conditions and wishes in the past use hätte/wäre + Partizip II: Wenn ich Zeit gehabt hätte, wäre ich gekommen. With modals: hätte kommen können, hätte gehen müssen. Used for regret, criticism and hindsight: Das hättest du sagen sollen!',
      'Für irreale Bedingungen und Wünsche in der Vergangenheit: hätte/wäre + Partizip II – Wenn ich Zeit gehabt hätte, wäre ich gekommen. Mit Modalverben: hätte kommen können, hätte gehen müssen. Für Bedauern, Kritik, Rückblick: Das hättest du sagen sollen!',
    ),
    examples: [
      { german: 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', fa: 'اگر این را می‌دانستم، نمی‌آمدم.', en: 'If I had known that, I would not have come.', de: 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.' },
      { german: 'Ich hätte dir gern geholfen.', fa: 'دلم می‌خواست به تو کمک می‌کردم.', en: 'I would have liked to help you.', de: 'Ich hätte dir gern geholfen.' },
      { german: 'Du hättest früher anrufen sollen.', fa: 'باید زودتر زنگ می‌زدی.', en: 'You should have called earlier.', de: 'Du hättest früher anrufen sollen.' },
    ],
    exercise: { prompt: t('جای خالی: Wenn ich Zeit ___, wäre ich gekommen.', 'Fill in: If I ___ had time, I would have come.', 'Lücke: Wenn ich Zeit ___, wäre ich gekommen.'), options: ['hätte', 'habe', 'wäre', 'würde'], answer: 0, explain: t('گذشته‌ی غیرواقعی با hätte + Partizip II.', 'Unreal past uses hätte + Partizip II.', 'Irreale Vergangenheit mit hätte + Partizip II.') },
    tip: t('خطای رایج: استفاده از «würde» به‌جای «hätte/wäre» در گذشته: «würde gekommen sein» غیرطبیعی است.', 'Common mistake: using "würde" instead of "hätte/wäre" for the past; "würde gekommen sein" sounds unnatural.', 'Häufiger Fehler: "würde" statt "hätte/wäre" in der Vergangenheit; "würde gekommen sein" klingt unnatürlich.'),
  },
  {
    id: 'b1-relativsatz', level: 'B1',
    title: t('جمله‌های موصولی (Relativsätze)', 'Relative Clauses', 'Relativsätze'),
    summary: t('der, die, das, die — ضمیر موصولی با حالت و جنسیت اسم مطابق است.', 'der, die, das, die — the relative pronoun agrees in case and gender with the noun.', 'der, die, das, die – das Relativpronomen richtet sich nach Kasus und Genus.'),
    explanation: t(
      'جمله‌ی موصولی اسم را توصیف می‌کند و با ضمیر موصولی شروع می‌شود. ضمیر موصولی از حرف تعریف معین ساخته می‌شود: فاعلی: der, die, das, die؛ مفعولی: den, die, das, die؛ مضاف‌الیه: dem, der, dem, denen؛ اضافی: dessen, deren. حالت ضمیر موصولی را نقشی که در جمله‌ی پیرو دارد تعیین می‌کند، نه نقش اسم در جمله‌ی اصلی: Der Mann, den ich gesehen habe, ist mein Lehrer. (den چون در جمله‌ی پیرو مفعول است). فعل صرف‌شده در انتهای جمله‌ی موصولی قرار می‌گیرد. نمونه‌ها: Die Frau, die dort steht, ist meine Schwester. Das Buch, das ich lese, ist spannend. حروف اضافه پیش از ضمیر می‌آیند: Die Stadt, in der ich wohne, ist klein. برای کل جمله می‌توان از «was» استفاده کرد: Alles, was du sagst, ist richtig.',
      'A relative clause describes a noun and begins with a relative pronoun built from the definite article: der, die, das (nominative); den, die, das (accusative); dem, der, denen (dative); dessen, deren (genitive). The case depends on its role inside the relative clause. The verb goes to the end. Prepositions precede the pronoun: Die Stadt, in der ich wohne.',
      'Der Relativsatz beschreibt ein Nomen und beginnt mit einem Relativpronomen nach dem Muster des bestimmten Artikels: der, die, das (Nominativ); den, die, das (Akkusativ); dem, der, denen (Dativ); dessen, deren (Genitiv). Der Kasus richtet sich nach der Rolle im Relativsatz. Das Verb steht am Ende. Präpositionen stehen vor dem Pronomen: Die Stadt, in der ich wohne.',
    ),
    examples: [
      { german: 'Der Mann, der dort steht, ist mein Lehrer.', fa: 'مردی که آنجا ایستاده، معلم من است.', en: 'The man who is standing there is my teacher.', de: 'Der Mann, der dort steht, ist mein Lehrer.' },
      { german: 'Das ist die Stadt, in der ich geboren bin.', fa: 'این همان شهری است که در آن به دنیا آمده‌ام.', en: 'This is the city where I was born.', de: 'Das ist die Stadt, in der ich geboren bin.' },
      { german: 'Die Kinder, denen ich helfe, lernen Deutsch.', fa: 'کودکانی که به آنها کمک می‌کنم، آلمانی یاد می‌گیرند.', en: 'The children whom I help are learning German.', de: 'Die Kinder, denen ich helfe, lernen Deutsch.' },
    ],
    exercise: { prompt: t('جای خالی: Die Frau, ___ ich gestern gesehen habe, ist meine Tante.', 'Fill in: The woman ___ I saw yesterday is my aunt.', 'Lücke: Die Frau, ___ ich gestern gesehen habe, ist meine Tante.'), options: ['die', 'der', 'den', 'dem'], answer: 0, explain: t('در جمله‌ی پیرو مفعول است و مؤنث: die.', 'It is accusative feminine in the clause: die.', 'Im Nebensatz Akkusativ feminin: die.') },
    tip: t('خطای رایج: انتخاب ضمیر موصولی بر اساس جمله‌ی اصلی. نقش داخل جمله‌ی موصولی را بررسی کنید.', 'Common mistake: choosing the pronoun by its role in the main clause. Check the role inside the relative clause.', 'Häufiger Fehler: Pronomen nach dem Hauptsatz wählen. Die Rolle im Relativsatz prüfen.'),
  },
  {
    id: 'b1-infinitiv-zu', level: 'B1',
    title: t('ساخت‌های مصدری با zu و um ... zu', 'Infinitive Clauses with zu and um ... zu', 'Infinitivsätze mit zu und um ... zu'),
    summary: t('Ich versuche, ... zu lernen — هدف، قصد و نیت.', 'Ich versuche, ... zu lernen — purpose, intention and aim.', 'Ich versuche, ... zu lernen – Zweck, Absicht, Ziel.'),
    explanation: t(
      'ساخت «zu + مصدر» در انتهای جمله‌ی پیرو می‌آید و با کاما از جمله‌ی اصلی جدا می‌شود: Ich versuche, Deutsch zu lernen. برای بیان هدف از «um ... zu» استفاده می‌کنیم: Ich lerne Deutsch, um in Berlin zu studieren (آلمانی می‌خوانم تا در برلین تحصیل کنم). برای منفی کردن «ohne ... zu»: Er geht, ohne sich zu verabschieden. فعل‌هایی که معمولاً با zu + مصدر می‌آیند: versuchen، beginnen، aufhören، vergessen، vorhaben، hoffen، planen، bitten، es ist wichtig/möglich/schwer. در فعل‌های وجهی و افعال ادراکی (sehen, hören, lassen) از «zu» استفاده نمی‌شود: Ich muss gehen. Ich lasse mein Auto reparieren. نکته‌ی جداشدنی‌ها: «zu» بین پیشوند و ریشه می‌آید: aufzustehen, einzukaufen.',
      'The construction zu + infinitive stands at the end of an infinitive clause, separated by a comma: Ich versuche, Deutsch zu lernen. Use um ... zu for purpose: Ich lerne Deutsch, um in Berlin zu studieren. Negative: ohne ... zu. Verbs like versuchen, beginnen, aufhören, vergessen, hoffen, planen take zu + infinitive. Modals and perception verbs do not: Ich muss gehen.',
      'Die Konstruktion zu + Infinitiv steht am Ende des Infinitivsatzes, durch Komma getrennt: Ich versuche, Deutsch zu lernen. Für den Zweck: um ... zu – Ich lerne Deutsch, um in Berlin zu studieren. Verneinend: ohne ... zu. Verben wie versuchen, beginnen, aufhören, vergessen, hoffen, planen stehen mit zu + Infinitiv. Modalverben und Wahrnehmungsverben ohne zu: Ich muss gehen.',
    ),
    examples: [
      { german: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', fa: 'آلمانی می‌خوانم تا در آلمان کار کنم.', en: 'I am learning German in order to work in Germany.', de: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.' },
      { german: 'Es ist wichtig, jeden Tag zu üben.', fa: 'مهم است که هر روز تمرین کنیم.', en: 'It is important to practise every day.', de: 'Es ist wichtig, jeden Tag zu üben.' },
      { german: 'Er hat vergessen, die Tür zu schließen.', fa: 'او فراموش کرد در را ببندد.', en: 'He forgot to close the door.', de: 'Er hat vergessen, die Tür zu schließen.' },
    ],
    exercise: { prompt: t('جای خالی: Ich gehe zum Arzt, ___ mich zu untersuchen.', 'Fill in: I am going to the doctor ___ to be examined.', 'Lücke: Ich gehe zum Arzt, ___ mich zu untersuchen.'), options: ['um', 'zu', 'damit', 'dass'], answer: 0, explain: t('هدف با «um ... zu» بیان می‌شود.', 'Purpose is expressed with "um ... zu".', 'Der Zweck wird mit "um ... zu" ausgedrückt.') },
    tip: t('خطای رایج: «um zu lernen Deutsch» — ترتیب غلط. مصدر باید در انتهای جمله‌ی پیرو باشد: «um Deutsch zu lernen».', 'Common mistake: "um zu lernen Deutsch" — wrong order. The infinitive goes at the end.', 'Häufiger Fehler: "um zu lernen Deutsch" – falsche Wortstellung. Der Infinitiv steht am Ende.'),
  },
  {
    id: 'b1-genitiv', level: 'B1',
    title: t('حالت اضافی (Genitiv)', 'The Genitive Case', 'Der Genitiv'),
    summary: t('des Mannes, der Frau — مالکیت و حروف اضافه‌ی خاص.', 'des Mannes, der Frau — possession and special prepositions.', 'des Mannes, der Frau – Besitz und besondere Präpositionen.'),
    explanation: t(
      'Genitiv حالت مالکیت است: Das ist das Auto meines Vaters. حرف تعریف معین: مذکر des + «-s/-es»، مؤنث der، خنثی des + «-s/-es»، جمع der. نامعین: eines, einer, eines, keiner. اسم مذکر و خنثی در Genitiv «-s» یا «-es» می‌گیرد: des Mannes, des Kindes, des Autos. اسم‌های ضعیف (مثل der Name → des Namens، der Student → des Studenten) پایان «-en/-n» می‌گیرند. کاربردها: مالکیت (das Haus meiner Eltern)، پس از حروف اضافه‌ی «wegen» (به‌خاطر)، «trotz» (با وجود)، «während» (در طول)، «statt» (به‌جای)، «innerhalb/außerhalb» (داخل/خارج)، و صفت‌های عالی: der beste Freund meines Bruders. در زبان گفتار اغلب از «von + Dativ» به‌جای Genitiv استفاده می‌شود: das Auto von meinem Vater.',
      'The genitive marks possession: das Auto meines Vaters. Articles: des + -s/-es (masc/neut), der (fem), der (plural); einen: eines, einer, eines. Weak nouns take -en (des Studenten). Used after wegen, trotz, während, statt, innerhalb, außerhalb. In speech, von + dative often replaces it.',
      'Der Genitiv zeigt Besitz: das Auto meines Vaters. Artikel: des + -s/-es (mask./neutr.), der (fem.), der (Plural); unbestimmt: eines, einer, eines. Schwache Nomen: -en (des Studenten). Nach wegen, trotz, während, statt, innerhalb, außerhalb. In der Umgangssprache oft von + Dativ.',
    ),
    examples: [
      { german: 'Das ist das Haus meiner Großeltern.', fa: 'این خانه‌ی پدربزرگ و مادربزرگم است.', en: 'This is my grandparents’ house.', de: 'Das ist das Haus meiner Großeltern.' },
      { german: 'Wegen des schlechten Wetters bleiben wir zu Hause.', fa: 'به‌خاطر هوای بد خانه می‌مانیم.', en: 'Because of the bad weather we are staying home.', de: 'Wegen des schlechten Wetters bleiben wir zu Hause.' },
      { german: 'Die Antwort meines Lehrers war sehr hilfreich.', fa: 'پاسخ معلمم خیلی کمک‌کننده بود.', en: 'My teacher’s answer was very helpful.', de: 'Die Antwort meines Lehrers war sehr hilfreich.' },
    ],
    exercise: { prompt: t('جای خالی: Das ist das Buch ___ Bruders. (mein)', 'Fill in: This is the book of ___ brother. (my)', 'Lücke: Das ist das Buch ___ Bruders. (mein)'), options: ['mein', 'meinen', 'meines', 'meinem'], answer: 2, explain: t('Genitiv مذکر: meines Bruders.', 'Genitive masculine: meines Bruders.', 'Genitiv maskulin: meines Bruders.') },
    tip: t('خطای رایج: «das Auto von meines Vaters». یا از Genitiv استفاده کنید یا از «von + Dativ»: von meinem Vater.', 'Common mistake: "das Auto von meines Vaters". Choose either genitive or von + dative: von meinem Vater.', 'Häufiger Fehler: "das Auto von meines Vaters". Entweder Genitiv oder von + Dativ: von meinem Vater.'),
  },
  {
    id: 'b1-konnektoren', level: 'B1',
    title: t('حروف ربط پیشرفته: deshalb, trotzdem, obwohl, damit', 'Advanced Connectors: deshalb, trotzdem, obwohl, damit', 'Konnektoren: deshalb, trotzdem, obwohl, damit'),
    summary: t('تفاوت Position 0 و Position 1 و انتهای جمله.', 'Distinguishing position 0, position 1 and sentence-final verbs.', 'Unterschied: Position 0, Position 1 und Verb am Ende.'),
    explanation: t(
      'حروف ربط بر اساس جایگاه فعل به سه دسته تقسیم می‌شوند. دسته‌ی صفر (Position 0 — جمله عوض نمی‌شود): und, aber, oder, denn, sondern. مثال: Ich bin müde, aber ich arbeite weiter. دسته‌ی اول (قید ربطی که جایگاه اول را می‌گیرد و فعل بعد از آن می‌آید): deshalb (بنابراین)، trotzdem (با این حال)، dann (سپس)، danach (بعد از آن)، außerdem (علاوه بر این)، sonst (وگرنه). مثال: Ich bin müde, deshalb bleibe ich zu Hause. دسته‌ی سوم (جمله‌ی پیرو با فعل در انتها): weil, dass, wenn, obwohl (با اینکه)، damit (تا اینکه)، während (در حالی که)، seitdem (از زمانی که)، bevor (پیش از آنکه)، nachdem (پس از آنکه). مقایسه‌ی معنایی: obwohl (با اینکه) + جمله‌ی پیرو / trotzdem (با این حال) + جایگاه اول. زیرا: weil (چون) / denn (زیرا، بدون جابه‌جایی). هدف: damit (تا) / um ... zu.',
      'Connectors fall into three groups. Position 0 (no change): und, aber, oder, denn, sondern. Position 1 adverbs (verb follows): deshalb, trotzdem, dann, danach, außerdem, sonst. Sentence-final verbs (subordinate clauses): weil, dass, wenn, obwohl, damit, während, seitdem, bevor, nachdem. Compare: obwohl (subordinate) vs. trotzdem (position 1); weil vs. denn; damit vs. um ... zu.',
      'Konnektoren bilden drei Gruppen. Position 0 (keine Änderung): und, aber, oder, denn, sondern. Position 1 (Verb folgt): deshalb, trotzdem, dann, danach, außerdem, sonst. Verb am Ende (Nebensätze): weil, dass, wenn, obwohl, damit, während, seitdem, bevor, nachdem. Vergleichen Sie: obwohl / trotzdem; weil / denn; damit / um ... zu.',
    ),
    examples: [
      { german: 'Ich war krank, deshalb konnte ich nicht kommen.', fa: 'بیمار بودم، بنابراین نتوانستم بیایم.', en: 'I was ill, therefore I could not come.', de: 'Ich war krank, deshalb konnte ich nicht kommen.' },
      { german: 'Obwohl es regnete, gingen wir spazieren.', fa: 'با اینکه باران می‌بارید، به قدم زدن رفتیم.', en: 'Although it was raining, we went for a walk.', de: 'Obwohl es regnete, gingen wir spazieren.' },
      { german: 'Ich lerne viel, damit ich die Prüfung bestehe.', fa: 'زیاد می‌خوانم تا در آزمون قبول شوم.', en: 'I study a lot so that I pass the exam.', de: 'Ich lerne viel, damit ich die Prüfung bestehe.' },
    ],
    exercise: { prompt: t('جای خالی: Ich bin müde, ___ gehe ich noch einkaufen.', 'Fill in: I am tired, ___ I am still going shopping.', 'Lücke: Ich bin müde, ___ gehe ich noch einkaufen.'), options: ['weil', 'deshalb', 'obwohl', 'trotzdem'], answer: 3, explain: t('تضاد + جایگاه اول فعل: trotzdem.', 'Contrast + verb in position 2: trotzdem.', 'Gegensatz + Verb an zweiter Stelle: trotzdem.') },
    tip: t('خطای رایج: «deshalb ich bleibe» — بعد از deshalb فعل باید جایگاه دوم باشد: deshalb bleibe ich.', 'Common mistake: "deshalb ich bleibe". After deshalb the verb takes position 2: deshalb bleibe ich.', 'Häufiger Fehler: "deshalb ich bleibe". Nach deshalb steht das Verb an Position 2: deshalb bleibe ich.'),
  },
  {
    id: 'b1-indirekte-frage', level: 'B1',
    title: t('سؤال‌های غیرمستقیم و حروف اضافه‌ی wo-/da-', 'Indirect Questions and wo-/da- Compounds', 'Indirekte Fragen und wo-/da- Verbindungen'),
    summary: t('Ich weiß nicht, ob ... / wann ... — و worauf, darauf.', 'Ich weiß nicht, ob ... / wann ... — plus worauf, darauf.', 'Ich weiß nicht, ob ... / wann ... – plus worauf, darauf.'),
    explanation: t(
      'سؤال غیرمستقیم بخشی از یک جمله‌ی پیرو است، پس فعل به انتها می‌رود. اگر سؤال با کلمه‌ی پرسشی شروع شود همان کلمه حفظ می‌شود: Ich weiß nicht, wann der Zug fährt. اگر سؤال بله/خیر باشد از «ob» استفاده می‌کنیم: Können Sie mir sagen, ob der Kurs frei ist? برای پرسیدن درباره‌ی اشیا با حرف اضافه، «wo(r)- + حرف اضافه» ساخته می‌شود: worauf, woran, womit, wovon, worüber, wozu. برای اشاره به آن در پاسخ از «da(r)- + حرف اضافه»: darauf, daran, damit, davon, darüber, dazu. مثال: Worauf wartest du? — Ich warte darauf. Worüber sprichst du? — Ich spreche darüber. اگر اسم بیاید از «حرف اضافه + ضمیر» استفاده می‌شود: Auf wen wartest du? — Auf meinen Freund. این ساخت‌ها در B1 برای روانی گفتار بسیار مهم‌اند.',
      'An indirect question is a subordinate clause, so the verb goes to the end. Wh-questions keep their question word; yes/no questions use ob. For things, use wo(r)- + preposition (worauf, woran, womit) and answer with da(r)- (darauf, daran, damit). With people use preposition + pronoun: Auf wen wartest du?',
      'Die indirekte Frage ist ein Nebensatz, das Verb steht am Ende. W-Fragen behalten das Fragewort; Entscheidungsfragen nutzen ob. Für Dinge: wo(r)- + Präposition (worauf, woran, womit), Antwort mit da(r)- (darauf, daran, damit). Bei Personen: Präposition + Pronomen – Auf wen wartest du?',
    ),
    examples: [
      { german: 'Können Sie mir sagen, wo der Bahnhof ist?', fa: 'می‌توانید بگویید ایستگاه کجاست؟', en: 'Can you tell me where the station is?', de: 'Können Sie mir sagen, wo der Bahnhof ist?' },
      { german: 'Ich weiß nicht, ob er heute kommt.', fa: 'نمی‌دانم آیا امروز می‌آید.', en: 'I don’t know whether he is coming today.', de: 'Ich weiß nicht, ob er heute kommt.' },
      { german: 'Worüber hast du gesprochen? — Darüber.', fa: 'درباره‌ی چه صحبت کردی؟ — درباره‌ی همان.', en: 'What did you talk about? — About that.', de: 'Worüber hast du gesprochen? — Darüber.' },
    ],
    exercise: { prompt: t('جای خالی: Ich weiß nicht, ___ er kommt.', 'Fill in: I don’t know ___ he is coming.', 'Lücke: Ich weiß nicht, ___ er kommt.'), options: ['ob', 'wenn', 'dass', 'weil'], answer: 0, explain: t('برای سؤال بله/خیر غیرمستقیم «ob» به کار می‌رود.', 'For an indirect yes/no question use "ob".', 'Für indirekte Entscheidungsfragen: "ob".') },
    tip: t('خطای رایج: استفاده از «wenn» به‌جای «ob» در معنای «آیا». «wenn» فقط شرط یا زمان است.', 'Common mistake: using "wenn" for "whether". "wenn" only means if/when.', 'Häufiger Fehler: "wenn" statt "ob" für "whether". "wenn" ist nur konditional/temporal.'),
  },
  {
    id: 'b1-futur', level: 'B1',
    title: t('آینده با werden + مصدر و حال به‌عنوان آینده', 'Future with werden + Infinitive', 'Futur mit werden + Infinitiv'),
    summary: t('Ich werde ... machen — پیش‌بینی، قصد و وعده.', 'Ich werde ... machen — prediction, intention and promise.', 'Ich werde ... machen – Vorhersage, Absicht, Versprechen.'),
    explanation: t(
      'آینده‌ی آلمانی با «werden + مصدر» ساخته می‌شود: Ich werde morgen nach Berlin fahren. فعل werden در جایگاه دوم صرف می‌شود (werde, wirst, wird, werden, werdet, werden) و مصدر به انتها می‌رود. اما در زبان روزمره، آینده معمولاً با حال + قید زمان بیان می‌شود: Morgen fahre ich nach Berlin. کاربردهای Futur I: پیش‌بینی (Es wird morgen regnen)، وعده (Ich werde dir helfen)، قصد (Ich werde Medizin studieren)، حدس (Er wird wohl zu Hause sein). ساخت «werden + Partizip II + worden» مربوط به مجهول است، نه آینده. برای آینده‌ی کامل از Futur II استفاده می‌شود: Er wird angekommen sein (احتمالاً رسیده است). نکته: «werden» در معنای «شدن» هم به کار می‌رود: Ich werde Arzt.',
      'The future is formed with werden + infinitive: Ich werde morgen nach Berlin fahren. werden is conjugated in position 2 and the infinitive goes to the end. In everyday speech the present + time expression is more common. Futur I expresses predictions, promises, intentions and suppositions. Futur II (werden + Partizip II + haben/sein) expresses completed future or probability.',
      'Das Futur wird mit werden + Infinitiv gebildet: Ich werde morgen nach Berlin fahren. werden steht konjugiert an Position 2, der Infinitiv am Ende. In der Alltagssprache ist Präsens + Zeitangabe häufiger. Futur I: Vorhersage, Versprechen, Absicht, Vermutung. Futur II: Er wird angekommen sein (Wahrscheinlichkeit).',
    ),
    examples: [
      { german: 'Ich werde nächstes Jahr in Deutschland studieren.', fa: 'سال آینده در آلمان تحصیل خواهم کرد.', en: 'Next year I will study in Germany.', de: 'Ich werde nächstes Jahr in Deutschland studieren.' },
      { german: 'Es wird heute Abend regnen.', fa: 'امشب باران خواهد بارید.', en: 'It will rain tonight.', de: 'Es wird heute Abend regnen.' },
      { german: 'Wir werden dich nicht vergessen.', fa: 'ما تو را فراموش نخواهیم کرد.', en: 'We will not forget you.', de: 'Wir werden dich nicht vergessen.' },
    ],
    exercise: { prompt: t('کدام جمله‌ی آینده درست است؟', 'Which future sentence is correct?', 'Welcher Futursatz ist richtig?'), options: ['Ich werde morgen kommen.', 'Ich werde morgen gekommen.', 'Ich werde morgen zu kommen.', 'Ich werde morgen kommen werde.'], answer: 0, explain: t('werden + مصدر در انتها: werde ... kommen.', 'werden + infinitive at the end: werde ... kommen.', 'werden + Infinitiv am Ende: werde ... kommen.') },
    tip: t('خطای رایج: استفاده‌ی زیاد از Futur. آلمانی‌زبان‌ها معمولاً می‌گویند «Morgen komme ich».', 'Common mistake: overusing the future. Native speakers usually say "Morgen komme ich".', 'Häufiger Fehler: Futur zu oft nutzen. Muttersprachler sagen meist "Morgen komme ich".'),
  },
  {
    id: 'b1-praepositionen-erweitert', level: 'B1',
    title: t('حروف اضافه‌ی Genitiv و قیدهای مکانی', 'Genitive Prepositions and Place Adverbs', 'Genitivpräpositionen und Ortsadverbien'),
    summary: t('wegen, trotz, während, statt + Genitiv — و herein/heraus, hinauf/hinunter.', 'wegen, trotz, während, statt + genitive — and herein/heraus, hinauf/hinunter.', 'wegen, trotz, während, statt + Genitiv – und herein/heraus, hinauf/hinunter.'),
    explanation: t(
      'گروهی از حروف اضافه با Genitiv می‌آیند: wegen (به‌خاطر)، trotz (با وجود)، während (در طول)، statt/anstelle (به‌جای)، außerhalb (بیرونِ)، innerhalb (درونِ)، aufgrund (بر اساس). مثال: Trotz des Regens fuhren wir Fahrrad. در زبان گفتار گاهی Dativ هم دیده می‌شود: wegen dem Wetter (غیررسمی). قیدهای مکانی جهت‌دار: herein (به درون، به‌سوی گوینده) / heraus (به بیرون)؛ hinein/hinaus؛ hinauf (به بالا) / herauf؛ hinunter / herunter؛ hinüber / herüber. «hin-» حرکت به دور از گوینده، «her-» حرکت به‌سوی گوینده را نشان می‌دهد. مثال: Komm herein! (بیا داخل) Er geht hinaus. برای مکان ثابت: drinnen, draußen, oben, unten, drüben. نکته: «nach Hause» (به خانه)، «zu Hause» (در خانه)، «von zu Hause» (از خانه).',
      'Some prepositions take the genitive: wegen, trotz, während, statt, außerhalb, innerhalb, aufgrund. Place adverbs with direction: herein/heraus, hinein/hinaus, hinauf/herauf, hinunter/herunter; hin- moves away from the speaker, her- towards the speaker. Static place: drinnen, draußen, oben, unten.',
      'Einige Präpositionen stehen mit Genitiv: wegen, trotz, während, statt, außerhalb, innerhalb, aufgrund. Richtungsadverbien: herein/heraus, hinein/hinaus, hinauf/herauf, hinunter/herunter; hin- vom Sprecher weg, her- zum Sprecher hin. Ortsangabe: drinnen, draußen, oben, unten.',
    ),
    examples: [
      { german: 'Trotz des schlechten Wetters gingen wir spazieren.', fa: 'با وجود هوای بد قدم زدیم.', en: 'Despite the bad weather we went for a walk.', de: 'Trotz des schlechten Wetters gingen wir spazieren.' },
      { german: 'Komm herein, es regnet!', fa: 'بیا داخل، باران می‌بارد!', en: 'Come in, it’s raining!', de: 'Komm herein, es regnet!' },
      { german: 'Statt eines Briefes schrieb sie eine E-Mail.', fa: 'به‌جای نامه، ایمیل نوشت.', en: 'Instead of a letter she wrote an email.', de: 'Statt eines Briefes schrieb sie eine E-Mail.' },
    ],
    exercise: { prompt: t('جای خالی: ___ des Regens gingen wir raus. (با وجود)', 'Fill in: ___ the rain we went out. (despite)', 'Lücke: ___ des Regens gingen wir raus. (trotz)'), options: ['Wegen', 'Trotz', 'Während', 'Statt'], answer: 1, explain: t('تضاد با Genitiv: Trotz des Regens.', 'Contrast with genitive: Trotz des Regens.', 'Gegensatz mit Genitiv: Trotz des Regens.') },
    tip: t('خطای رایج: «wegen dem Wetter» در نوشتار رسمی. شکل درست: wegen des Wetters.', 'Common mistake: "wegen dem Wetter" in formal writing. Correct: wegen des Wetters.', 'Häufiger Fehler: "wegen dem Wetter" im formellen Schriftdeutsch. Richtig: wegen des Wetters.'),
  },
  {
    id: 'b1-adjektiv-nomen', level: 'B1',
    title: t('صفت‌ها به‌صورت اسم (Adjektive als Nomen)', 'Adjectives Used as Nouns', 'Adjektive als Nomen'),
    summary: t('der Alte, die Deutsche, ein Reisender — اسم‌های صفتی.', 'der Alte, die Deutsche, ein Reisender — nominalised adjectives.', 'der Alte, die Deutsche, ein Reisender – nominalisierte Adjektive.'),
    explanation: t(
      'بسیاری از صفت‌ها در آلمانی به‌عنوان اسم به کار می‌روند و مانند صفت صرف می‌شوند: der Alte (پیرمرد)، die Alte، ein Alter، die Deutschen (آلمانی‌ها)، der Deutsche، ein Deutscher. صفت‌های اسمی‌شده با حرف بزرگ نوشته می‌شوند. الگوها: «der/die + صفت» (مشخص) و «ein/eine + صفت» (نامشخص). نکته‌ی مهم: در جمع با حرف تعریف معین «-en» می‌گیرد: die Deutschen، die Alten؛ با ein: Deutsche (آلمانی‌ها)، Alte (پیرها). سایر نمونه‌ها: der Erwachsene (بزرگسال)، der Jugendliche (جوان)، der Verletzte (زخمی)، der Arbeitslose (بیکار)، der Reisende (مسافر)، der Bekannte (آشنا)، der Verwandte (خویشاوند)، etwas Neues (چیز جدیدی)، nichts Wichtiges (هیچ چیز مهمی). این ساخت‌ها در آزمون‌های B1 و B2 بسیار پرتکرارند.',
      'Many adjectives are used as nouns and decline like adjectives: der Alte, die Deutschen, ein Deutscher. They are capitalised. With a definite article the plural takes -en (die Deutschen); with ein, Deutsche/Alte. Other examples: der Erwachsene, der Jugendliche, der Verletzte, der Reisende, etwas Neues, nichts Wichtiges.',
      'Viele Adjektive werden als Nomen verwendet und wie Adjektive dekliniert: der Alte, die Deutschen, ein Deutscher. Sie werden großgeschrieben. Mit bestimmtem Artikel: Plural -en (die Deutschen); mit ein: Deutsche/Alte. Weitere: der Erwachsene, der Jugendliche, der Verletzte, der Reisende, etwas Neues, nichts Wichtiges.',
    ),
    examples: [
      { german: 'Die Deutschen trinken gern Bier.', fa: 'آلمانی‌ها دوست دارند آبجو بنوشند.', en: 'Germans like drinking beer.', de: 'Die Deutschen trinken gern Bier.' },
      { german: 'Ein Bekannter von mir wohnt in München.', fa: 'یکی از آشنایان من در مونیخ زندگی می‌کند.', en: 'An acquaintance of mine lives in Munich.', de: 'Ein Bekannter von mir wohnt in München.' },
      { german: 'Hast du etwas Neues gehört?', fa: 'چیز جدیدی شنیده‌ای؟', en: 'Have you heard anything new?', de: 'Hast du etwas Neues gehört?' },
    ],
    exercise: { prompt: t('جای خالی: Ich habe einen ___ getroffen. (bekannt)', 'Fill in: I met an ___. (acquaintance)', 'Lücke: Ich habe einen ___ getroffen. (bekannt)'), options: ['Bekannter', 'Bekannte', 'Bekannten', 'Bekanntes'], answer: 2, explain: t('پس از einen مفعولی مذکر «-en»: einen Bekannten.', 'After einen (acc. masc.) the ending is -en: einen Bekannten.', 'Nach einen (Akk. mask.) Endung -en: einen Bekannten.') },
    tip: t('خطای رایج: نوشتن صفت اسمی با حرف کوچک. «die deutschen» غلط است؛ «die Deutschen» درست.', 'Common mistake: writing nominalised adjectives in lower case. "die deutschen" is wrong; "die Deutschen" is right.', 'Häufiger Fehler: nominalisierte Adjektive klein schreiben. "die deutschen" ist falsch; richtig: "die Deutschen".'),
  },
  {
    id: 'b1-temporale-nebensaetze', level: 'B1',
    title: t('جمله‌های پیروی زمانی: als, wenn, nachdem, bevor, während, seit', 'Temporal Clauses: als, wenn, nachdem, bevor, während, seit', 'Temporalsätze: als, wenn, nachdem, bevor, während, seit'),
    summary: t('als برای گذشته‌ی یک‌بار، wenn برای تکرار و آینده، nachdem با زمان‌ها.', 'als for one past event, wenn for repetition/future, nachdem with tense shift.', 'als für einmalige Vergangenheit, wenn für Wiederholung/Zukunft, nachdem mit Zeitverschiebung.'),
    explanation: t(
      '«als» برای رویداد یک‌بار در گذشته به کار می‌رود: Als ich klein war, wohnte ich in Isfahan. «wenn» برای رویدادهای تکرارشونده در گذشته، حال و آینده: Immer wenn ich ihn sehe, lacht er. Wenn ich nach Berlin komme, besuche ich dich. «nachdem» برای ترتیب زمانی است و زمان‌ها با هم فرق دارند: Nachdem ich gefrühstückt hatte, ging ich zur Arbeit (گذشته‌ی کامل + گذشته‌ی ساده). در حال: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit. «bevor» (پیش از آنکه): Bevor ich gehe, rufe ich dich an. «während» (در حالی که): Während ich koche, höre ich Musik. «seit/seitdem» (از زمانی که): Seitdem ich in Deutschland bin, lerne ich viel. «bis» (تا وقتی که): Warte, bis ich komme. «sobald» (به‌محض اینکه). همه‌ی این‌ها جمله‌ی پیرو هستند، پس فعل به انتها می‌رود.',
      'Use als for a single past event, wenn for repeated events and the future, nachdem for a sequence (with a tense shift: Nachdem ich gefrühstückt hatte, ging ich ...). Bevor, während, seit/seitdem, bis and sobald are also temporal conjunctions. All are subordinate clauses, so the verb goes to the end.',
      'als für ein einmaliges Ereignis in der Vergangenheit, wenn für Wiederholung und Zukunft, nachdem für die Abfolge (mit Zeitverschiebung: Nachdem ich gefrühstückt hatte, ging ich ...). Bevor, während, seit/seitdem, bis, sobald sind ebenfalls temporale Konjunktionen. Alle sind Nebensätze, das Verb steht am Ende.',
    ),
    examples: [
      { german: 'Als ich in Berlin war, besuchte ich das Brandenburger Tor.', fa: 'وقتی در برلین بودم، از دروازه‌ی براندنبورگ دیدن کردم.', en: 'When I was in Berlin, I visited the Brandenburg Gate.', de: 'Als ich in Berlin war, besuchte ich das Brandenburger Tor.' },
      { german: 'Nachdem ich die Prüfung bestanden hatte, feierten wir.', fa: 'پس از قبولی در آزمون، جشن گرفتیم.', en: 'After I had passed the exam, we celebrated.', de: 'Nachdem ich die Prüfung bestanden hatte, feierten wir.' },
      { german: 'Bevor du gehst, ruf mich bitte an.', fa: 'قبل از اینکه بروی، لطفاً به من زنگ بزن.', en: 'Before you go, please call me.', de: 'Bevor du gehst, ruf mich bitte an.' },
    ],
    exercise: { prompt: t('جای خالی: ___ ich ein Kind war, wohnte ich in Shiraz.', 'Fill in: ___ I was a child, I lived in Shiraz.', 'Lücke: ___ ich ein Kind war, wohnte ich in Shiraz.'), options: ['Wenn', 'Als', 'Nachdem', 'Bis'], answer: 1, explain: t('یک رویداد در گذشته: als.', 'A single past event: als.', 'Einmaliges Ereignis in der Vergangenheit: als.') },
    tip: t('خطای رایج: استفاده از «wenn» برای رویداد یک‌بار گذشته. «Wenn ich ein Kind war» غلط است؛ «Als ich ein Kind war».', 'Common mistake: "wenn" for a single past event. Correct: "Als ich ein Kind war".', 'Häufiger Fehler: "wenn" für ein einmaliges vergangenes Ereignis. Richtig: "Als ich ein Kind war".'),
  },
  {
    id: 'b1-konjunktiv-hoeflich', level: 'B1',
    title: t('مؤدبانه‌سازی و بیان احتمال با Modalverben', 'Polite Forms and Modality with Modal Verbs', 'Höflichkeit und Modalität mit Modalverben'),
    summary: t('sollte, müsste, dürfte — احتمال و توصیه‌ی ملایم.', 'sollte, müsste, dürfte — probability and soft recommendation.', 'sollte, müsste, dürfte – Wahrscheinlichkeit und sanfte Empfehlung.'),
    explanation: t(
      'افعال وجهی نه‌فقط توانایی و اجبار بلکه درجه‌ی احتمال و توصیه را هم بیان می‌کنند. «sollte» (Konjunktiv II از sollen) توصیه‌ی ملایم: Du solltest mehr schlafen. «müsste» احتمال قوی: Er müsste jetzt zu Hause sein (باید خانه باشد). «dürfte» احتمال ملایم و مؤدبانه: Das dürfte stimmen (احتمالاً درست است). «kann» احتمال: Er kann krank sein. «muss» استنتاج قطعی: Er muss krank sein (قطعاً بیمار است). «wird wohl» حدس: Er wird wohl krank sein. تفاوت «nicht müssen» (لازم نبودن) با «nicht dürfen» (اجازه نداشتن): Du musst nicht kommen (لازم نیست بیایی) / Du darfst nicht kommen (اجازه نداری بیایی). این تفاوت برای فارسی‌زبان‌ها بسیار مهم است چون در فارسی هر دو با «نباید» ترجمه می‌شوند.',
      'Modal verbs also express degrees of probability: sollte (soft recommendation), müsste (strong assumption), dürfte (polite assumption), kann (possibility), muss (certainty), wird wohl (guess). Distinguish "nicht müssen" (not necessary) from "nicht dürfen" (not allowed) — a key point for Persian speakers.',
      'Modalverben drücken auch Wahrscheinlichkeit aus: sollte (Empfehlung), müsste (starke Vermutung), dürfte (höfliche Vermutung), kann (Möglichkeit), muss (Gewissheit), wird wohl (Vermutung). Unterscheiden Sie "nicht müssen" (nicht nötig) und "nicht dürfen" (nicht erlaubt).',
    ),
    examples: [
      { german: 'Du solltest früher ins Bett gehen.', fa: 'بهتر است زودتر بخوابی.', en: 'You should go to bed earlier.', de: 'Du solltest früher ins Bett gehen.' },
      { german: 'Er müsste jetzt in der Schule sein.', fa: 'باید الان در مدرسه باشد.', en: 'He should be at school by now.', de: 'Er müsste jetzt in der Schule sein.' },
      { german: 'Du musst nicht kommen, wenn du keine Zeit hast.', fa: 'اگر وقت نداری لازم نیست بیایی.', en: 'You don’t have to come if you have no time.', de: 'Du musst nicht kommen, wenn du keine Zeit hast.' },
    ],
    exercise: { prompt: t('«لازم نیست بیایی» کدام است؟', 'Which means "you don’t have to come"?', 'Welcher Satz bedeutet "du musst nicht kommen"?'), options: ['Du darfst nicht kommen.', 'Du musst nicht kommen.', 'Du sollst nicht kommen.', 'Du kannst nicht kommen.'], answer: 1, explain: t('nicht müssen = لازم نبودن؛ nicht dürfen = اجازه نداشتن.', 'nicht müssen = not necessary; nicht dürfen = not allowed.', 'nicht müssen = nicht nötig; nicht dürfen = nicht erlaubt.') },
    tip: t('خطای رایج: «Du darfst nicht kommen» را به معنای «لازم نیست بیایی» به کار بردن؛ این یعنی «اجازه نداری بیایی».', 'Common mistake: using "Du darfst nicht kommen" to mean "you don’t have to come" — it means "you are not allowed".', 'Häufiger Fehler: "Du darfst nicht kommen" für "du musst nicht kommen" – es heißt "nicht erlaubt".'),
  },
  // ═══════════════════════ B2 ═══════════════════════
  {
    id: 'b2-passiv-erweitert', level: 'B2',
    title: t('مجهول پیشرفته: Modalverben، Passiv mit es، Zustandspassiv', 'Advanced Passive: Modals, Impersonal Passive, Stative Passive', 'Erweitertes Passiv: Modalverben, es-Passiv, Zustandspassiv'),
    summary: t('muss gemacht werden / es wird getanzt / ist gemacht — سه الگوی کلیدی.', 'muss gemacht werden / es wird getanzt / ist gemacht — three key patterns.', 'muss gemacht werden / es wird getanzt / ist gemacht – drei Muster.'),
    explanation: t(
      'در B2 مجهول با افعال وجهی نیز ساخته می‌شود: «مصدر فعل + Partizip II + werden»: Die Hausaufgaben müssen gemacht werden. Das Problem muss gelöst werden. زمان گذشته: Die Aufgaben mussten gemacht werden. Perfekt: Die Aufgaben haben gemacht werden müssen. مجهول بی‌فاعل با «es» یا بدون فاعل: Es wird getanzt. Hier wird nicht geraucht. مجهول با «von» برای اشخاص و «durch» برای وسایل/علت‌ها: Der Brief wurde von Maria durch die Post geschickt. تفاوت مجهول فرایندی (Vorgangspassiv) با مجهول وضعیتی (Zustandspassiv): Das Fenster wird geöffnet (فرایند: دارد باز می‌شود) / Das Fenster ist geöffnet (وضعیت: باز است). تفاوت را با صفت مفعولی مقایسه کنید: Die Tür ist geschlossen (بسته است). در متون علمی و رسمی، مجهول با «lassen sich» و «sich lassen» هم رایج است: Das lässt sich leicht erklären.',
      'In B2 the passive also combines with modals: modal + Partizip II + werden (Die Hausaufgaben müssen gemacht werden). Impersonal passive: Es wird getanzt. Use von for people and durch for means/causes. Distinguish process passive (wird geöffnet) from stative passive (ist geöffnet). Scientific texts often use "lässt sich": Das lässt sich leicht erklären.',
      'Im B2 wird das Passiv mit Modalverben kombiniert: Modalverb + Partizip II + werden (Die Hausaufgaben müssen gemacht werden). Unpersönliches Passiv: Es wird getanzt. von für Personen, durch für Mittel/Ursachen. Vorgangspassiv (wird geöffnet) vs. Zustandspassiv (ist geöffnet). Wissenschaftlich oft "lässt sich": Das lässt sich leicht erklären.',
    ),
    examples: [
      { german: 'Die Hausaufgaben müssen bis morgen gemacht werden.', fa: 'تکالیف باید تا فردا انجام شوند.', en: 'The homework must be done by tomorrow.', de: 'Die Hausaufgaben müssen bis morgen gemacht werden.' },
      { german: 'Das Fenster ist seit gestern geöffnet.', fa: 'پنجره از دیروز باز است.', en: 'The window has been open since yesterday.', de: 'Das Fenster ist seit gestern geöffnet.' },
      { german: 'In diesem Restaurant wird nicht geraucht.', fa: 'در این رستوران سیگار کشیده نمی‌شود.', en: 'Smoking is not allowed in this restaurant.', de: 'In diesem Restaurant wird nicht geraucht.' },
    ],
    exercise: { prompt: t('«باید حل شود» کدام است؟', 'Which means "must be solved"?', 'Welches bedeutet "muss gelöst werden"?'), options: ['Das Problem muss lösen.', 'Das Problem muss gelöst werden.', 'Das Problem wird lösen.', 'Das Problem ist lösen.'], answer: 1, explain: t('Modal + Partizip II + werden: muss gelöst werden.', 'Modal + Partizip II + werden: muss gelöst werden.', 'Modalverb + Partizip II + werden: muss gelöst werden.') },
    tip: t('خطای رایج: «Das Problem muss lösen» (فعل وجهی بدون Partizip II).', 'Common mistake: "Das Problem muss lösen" — the modal needs Partizip II + werden.', 'Häufiger Fehler: "Das Problem muss lösen" – das Modalverb braucht Partizip II + werden.'),
  },
  {
    id: 'b2-konjunktiv2-vergangenheit', level: 'B2',
    title: t('Konjunktiv II گذشته با افعال وجهی و Passiv', 'Past Subjunctive II with Modals and Passive', 'Konjunktiv II der Vergangenheit mit Modalverben und Passiv'),
    summary: t('hätte machen müssen, hätte gemacht werden müssen — لایه‌های پیشرفته.', 'hätte machen müssen, hätte gemacht werden müssen — advanced layers.', 'hätte machen müssen, hätte gemacht werden müssen – fortgeschrittene Formen.'),
    explanation: t(
      'در B2 ساخت‌های پیچیده‌تر Konjunktiv II گذشته بررسی می‌شوند. با افعال وجهی: «hätte + مصدر + Partizip II فعل وجهی»: Ich hätte früher kommen müssen (باید زودتر می‌آمدم). Du hättest das nicht sagen dürfen. Er hätte uns helfen können. با مجهول: «hätte + Partizip II + werden + müssen»: Das hätte gemacht werden müssen (باید انجام می‌شد). Das Problem hätte gelöst werden können. کاربردها: انتقاد، پشیمانی، پیشنهاد، مقایسه‌ی واقعیت با احتمال. ساخت «hätte ... werden können» در آزمون‌های ÖSD و Goethe سطح B2/C1 بسیار پرتکرار است. برای بیان امکان در گذشته: «Das hätte passieren können» (ممکن بود رخ دهد). تفاوت مهم با واقعیت: «Ich habe das gemacht» (انجام دادم) در مقابل «Ich hätte das machen können» (می‌توانستم انجام دهم).',
      'In B2 the past subjunctive gets more complex. With modals: hätte + infinitive + modal participle (Ich hätte früher kommen müssen). With the passive: hätte + Partizip II + werden + modal (Das hätte gemacht werden müssen). Used for criticism, regret, suggestions and unrealised possibilities — very common in ÖSD and Goethe exams.',
      'Im B2 werden komplexere Formen behandelt. Mit Modalverben: hätte + Infinitiv + Partizip des Modalverbs (Ich hätte früher kommen müssen). Mit Passiv: hätte + Partizip II + werden + Modalverb (Das hätte gemacht werden müssen). Für Kritik, Bedauern, Vorschläge und verpasste Möglichkeiten – sehr häufig in ÖSD- und Goethe-Prüfungen.',
    ),
    examples: [
      { german: 'Ich hätte früher kommen müssen.', fa: 'باید زودتر می‌آمدم.', en: 'I should have come earlier.', de: 'Ich hätte früher kommen müssen.' },
      { german: 'Das Problem hätte gelöst werden können.', fa: 'مشکل می‌توانست حل شود.', en: 'The problem could have been solved.', de: 'Das Problem hätte gelöst werden können.' },
      { german: 'Das hätte nicht passieren dürfen.', fa: 'نباید این اتفاق می‌افتاد.', en: 'That should never have happened.', de: 'Das hätte nicht passieren dürfen.' },
    ],
    exercise: { prompt: t('جای خالی: Das ___ gelöst werden können.', 'Fill in: The problem ___ have been solved.', 'Lücke: Das ___ gelöst werden können.'), options: ['hätte', 'wäre', 'würde', 'hat'], answer: 0, explain: t('hätte + Partizip II + werden + können.', 'hätte + Partizip II + werden + können.', 'hätte + Partizip II + werden + können.') },
    tip: t('خطای رایج: «hätte gelöst werden gekonnt» — ترتیب غلط. شکل درست: «hätte gelöst werden können».', 'Common mistake: "hätte gelöst werden gekonnt" — wrong order. Correct: "hätte gelöst werden können".', 'Häufiger Fehler: "hätte gelöst werden gekonnt" – falsche Reihenfolge. Richtig: "hätte gelöst werden können".'),
  },
  {
    id: 'b2-partizipialkonstruktionen', level: 'B2',
    title: t('ساخت‌های وصفی: Partizip I و Partizip II به‌عنوان صفت', 'Participle Constructions as Adjectives', 'Partizipialkonstruktionen als Adjektive'),
    summary: t('das lachende Kind, das gelöste Problem — فشرده‌سازی جمله.', 'das lachende Kind, das gelöste Problem — condensing clauses.', 'das lachende Kind, das gelöste Problem – Verdichtung von Sätzen.'),
    explanation: t(
      'Partizip I (مصدر + d) عمل جاری و فعال را نشان می‌دهد: das lachende Kind (کودکی که می‌خندد)، die steigenden Preise (قیمت‌های رو به افزایش). Partizip II عمل کامل‌شده و اغلب مفعولی را نشان می‌دهد: das gelöste Problem (مسئله‌ی حل‌شده)، der geschriebene Brief. صفت ساخته‌شده از Partizip مانند صفت معمولی صرف می‌شود: die lachenden Kinder، mit dem gelösten Problem. این ساخت‌ها جمله‌های موصولی را فشرده می‌کنند: Das Kind, das lacht → das lachende Kind. در متون رسمی و علمی رایج‌اند: die zu treffenden Maßnahmen (اقداماتی که باید انجام شوند)، die oben genannten Gründe (دلایل ذکرشده). ساخت «zu + Partizip I» معنای باید/ضرورت می‌دهد: die zu lösende Aufgabe. توجه: Partizip I با فعل‌های ناگذر به‌کار می‌رود، Partizip II با گذرا و ناگذر.',
      'Partizip I (infinitive + d) shows an ongoing active action: das lachende Kind. Partizip II shows a completed, often passive state: das gelöste Problem. Both decline like adjectives. They condense relative clauses. The construction zu + Partizip I expresses necessity: die zu lösende Aufgabe. Common in formal and scientific texts.',
      'Partizip I (Infinitiv + d) zeigt eine laufende aktive Handlung: das lachende Kind. Partizip II zeigt einen abgeschlossenen, oft passiven Zustand: das gelöste Problem. Beide werden wie Adjektive dekliniert. Sie verdichten Relativsätze. zu + Partizip I drückt Notwendigkeit aus: die zu lösende Aufgabe. Typisch für formelle und wissenschaftliche Texte.',
    ),
    examples: [
      { german: 'Das lachende Kind spielt im Garten.', fa: 'کودکِ خندان در باغ بازی می‌کند.', en: 'The laughing child is playing in the garden.', de: 'Das lachende Kind spielt im Garten.' },
      { german: 'Die steigenden Preise machen uns Sorgen.', fa: 'قیمت‌های رو به افزایش ما را نگران می‌کنند.', en: 'Rising prices worry us.', de: 'Die steigenden Preise machen uns Sorgen.' },
      { german: 'Die zu lösende Aufgabe ist sehr schwer.', fa: 'تکلیفی که باید حل شود بسیار سخت است.', en: 'The task to be solved is very difficult.', de: 'Die zu lösende Aufgabe ist sehr schwer.' },
    ],
    exercise: { prompt: t('«کتابِ نوشته‌شده» کدام است؟', 'Which is "the written book"?', 'Welches ist "das geschriebene Buch"?'), options: ['das schreibende Buch', 'das geschriebene Buch', 'das zu schreibendes Buch', 'das schreiben Buch'], answer: 1, explain: t('Partizip II + صرف صفت: das geschriebene Buch.', 'Partizip II + adjective ending: das geschriebene Buch.', 'Partizip II + Adjektivendung: das geschriebene Buch.') },
    tip: t('خطای رایج: استفاده از Partizip I برای عمل کامل‌شده: «das geschriebende Buch». «schreibend» یعنی در حال نوشتن.', 'Common mistake: using Partizip I for a completed action: "das geschriebende Buch". "schreibend" means "writing".', 'Häufiger Fehler: Partizip I für eine abgeschlossene Handlung: "das geschriebende Buch". "schreibend" heißt "gerade schreibend".'),
  },
  {
    id: 'b2-nominalisierung', level: 'B2',
    title: t('اسم‌سازی افعال و صفت‌ها (Nominalisierung)', 'Nominalisation of Verbs and Adjectives', 'Nominalisierung von Verben und Adjektiven'),
    summary: t('das Lernen, die Entscheidung, die Freundlichkeit — سبک نوشتاری رسمی.', 'das Lernen, die Entscheidung, die Freundlichkeit — formal written style.', 'das Lernen, die Entscheidung, die Freundlichkeit – formeller Schreibstil.'),
    explanation: t(
      'در زبان رسمی و علمی، جمله‌های فعلی به گروه‌های اسمی تبدیل می‌شوند. مصدرها با «das» اسم می‌شوند: das Lernen, das Lesen, das Schwimmen. پسوندهای رایج: «-ung» (die Entscheidung از entscheiden، die Lösung، die Erklärung، die Entwicklung)، «-heit/-keit» (die Freiheit، die Möglichkeit، die Schwierigkeit)، «-nis» (die Kenntnis، das Ergebnis)، «-schaft» (die Freundschaft)، «-e» (die Frage)، «-er» (der Lehrer). اسم‌سازی باعث فشردگی و رسمیت می‌شود: «Nach der Ankunft des Zuges ...» به‌جای «Nachdem der Zug angekommen war ...». در آزمون‌های نوشتاری B2/C1، استفاده‌ی درست از اسم‌سازی نمره‌ی سبک زبانی را بالا می‌برد. توجه به جنس دستوری: die Entscheidung، der Beginn، die Durchführung. ساخت‌های رایج: «bei + اسم» (هنگام)، «nach + اسم» (پس از)، «vor + اسم» (پیش از)، «während + Genitiv» (در طول)، «wegen + Genitiv» (به‌خاطر).',
      'Formal and academic German turns clauses into noun phrases. Infinitives become neuter nouns (das Lernen). Common suffixes: -ung, -heit/-keit, -nis, -schaft, -er. Nominalisation condenses and formalises: "Nach der Ankunft des Zuges" instead of "Nachdem der Zug angekommen war". Correct use raises the style mark in B2/C1 writing.',
      'Formelles und wissenschaftliches Deutsch verwandelt Sätze in Nominalgruppen. Infinitive werden zu Neutra (das Lernen). Häufige Suffixe: -ung, -heit/-keit, -nis, -schaft, -er. Nominalisierung verdichtet und formalisiert: "Nach der Ankunft des Zuges" statt "Nachdem der Zug angekommen war".',
    ),
    examples: [
      { german: 'Nach der Ankunft des Zuges gingen wir zum Hotel.', fa: 'پس از رسیدن قطار به هتل رفتیم.', en: 'After the train’s arrival we went to the hotel.', de: 'Nach der Ankunft des Zuges gingen wir zum Hotel.' },
      { german: 'Die Entwicklung der Technik verändert unser Leben.', fa: 'توسعه‌ی فناوری زندگی ما را تغییر می‌دهد.', en: 'The development of technology changes our lives.', de: 'Die Entwicklung der Technik verändert unser Leben.' },
      { german: 'Das Lesen hilft beim Lernen.', fa: 'خواندن در یادگیری کمک می‌کند.', en: 'Reading helps with learning.', de: 'Das Lesen hilft beim Lernen.' },
    ],
    exercise: { prompt: t('اسم ساخته‌شده از «entscheiden» کدام است؟', 'Which is the noun from "entscheiden"?', 'Welches ist das Nomen von "entscheiden"?'), options: ['die Entscheidung', 'das Entscheidenheit', 'die Entscheidnis', 'der Entscheid'], answer: 0, explain: t('با پسوند -ung: die Entscheidung.', 'With -ung: die Entscheidung.', 'Mit -ung: die Entscheidung.') },
    tip: t('خطای رایج: اشتباه در جنس دستوری اسم‌های ساخته‌شده: «der Entwicklung» غلط است؛ «die Entwicklung».', 'Common mistake: wrong gender of derived nouns: "der Entwicklung" is wrong; "die Entwicklung".', 'Häufiger Fehler: falsches Genus abgeleiteter Nomen: "der Entwicklung" ist falsch; richtig: "die Entwicklung".'),
  },
  {
    id: 'b2-konnektoren-fortgeschritten', level: 'B2',
    title: t('حروف ربط نوشتاری: dennoch, allerdings, hingegen, folglich, sofern', 'Formal Connectors: dennoch, allerdings, hingegen, folglich, sofern', 'Formelle Konnektoren: dennoch, allerdings, hingegen, folglich, sofern'),
    summary: t('واژگان پیوندی سطح بالا برای متن‌های استدلالی.', 'High-level linking words for argumentative texts.', 'Anspruchsvolle Konnektoren für argumentative Texte.'),
    explanation: t(
      'در نوشتار B2/C1 این حروف ربط جایگزین‌های رسمی‌ترند. دسته‌ی جایگاه اول (فعل بعد از آن): dennoch (با این حال)، allerdings (اما/البته)، hingegen (در مقابل)، folglich (در نتیجه)، infolgedessen (در نتیجه)، demzufolge (بر این اساس)، darüber hinaus (علاوه بر این)، zudem (همچنین)، anschließend (سپس)، zunächst (نخست). دسته‌ی جمله‌ی پیرو: sofern (به شرط آنکه)، soweit (تا آنجا که)، insofern (از آنجا که)، obgleich/obschon (با اینکه)، wenngleich (هرچند)، da (چون)، indem (با ... کردن)، ohne dass (بدون اینکه). کاربرد استدلالی: «Einerseits ... andererseits ...» (از یک سو ... از سوی دیگر)، «zwar ... aber ...» (هرچند ... اما ...)، «nicht nur ... sondern auch ...» (نه‌تنها ... بلکه ...). در مقابل، «trotzdem» محاوره‌ای‌تر و «dennoch» رسمی‌تر است. برای نتیجه‌گیری: «Zusammenfassend lässt sich sagen, dass ...»، «Abschließend möchte ich betonen, dass ...».',
      'Formal writing uses more elegant connectors. Position-1 adverbs: dennoch, allerdings, hingegen, folglich, infolgedessen, darüber hinaus, zudem, anschließend, zunächst. Subordinate conjunctions: sofern, soweit, insofern, obgleich, wenngleich, da, indem, ohne dass. Argumentative pairs: einerseits ... andererseits; zwar ... aber; nicht nur ... sondern auch.',
      'Formelles Schreiben nutzt elegantere Konnektoren. Position-1-Adverbien: dennoch, allerdings, hingegen, folglich, infolgedessen, darüber hinaus, zudem, anschließend, zunächst. Subordinierende Konjunktionen: sofern, soweit, insofern, obgleich, wenngleich, da, indem, ohne dass. Argumentative Paare: einerseits ... andererseits; zwar ... aber; nicht nur ... sondern auch.',
    ),
    examples: [
      { german: 'Das Angebot war gut; dennoch entschieden wir uns dagegen.', fa: 'پیشنهاد خوب بود؛ با این حال ما مخالفت کردیم.', en: 'The offer was good; nevertheless we decided against it.', de: 'Das Angebot war gut; dennoch entschieden wir uns dagegen.' },
      { german: 'Einerseits ist es teuer, andererseits ist es sehr qualitativ.', fa: 'از یک سو گران است، از سوی دیگر کیفیت بالایی دارد.', en: 'On the one hand it is expensive, on the other it is high quality.', de: 'Einerseits ist es teuer, andererseits ist es sehr hochwertig.' },
      { german: 'Sofern Sie einverstanden sind, schicken wir Ihnen den Vertrag.', fa: 'به شرط آنکه موافق باشید، قرارداد را برایتان می‌فرستیم.', en: 'Provided you agree, we will send you the contract.', de: 'Sofern Sie einverstanden sind, schicken wir Ihnen den Vertrag.' },
    ],
    exercise: { prompt: t('جای خالی: Er war krank; ___ kam er zur Arbeit.', 'Fill in: He was ill; ___ he came to work.', 'Lücke: Er war krank; ___ kam er zur Arbeit.'), options: ['deshalb', 'dennoch', 'folglich', 'zudem'], answer: 1, explain: t('تضاد رسمی: dennoch.', 'Formal contrast: dennoch.', 'Formeller Gegensatz: dennoch.') },
    tip: t('خطای رایج: «allerdings» در معنای «به‌هرحال» به کار می‌رود ولی باید فعل بعد از آن بیاید: «Allerdings ist es teuer».', 'Common mistake: after "allerdings" the verb must follow: "Allerdings ist es teuer".', 'Häufiger Fehler: Nach "allerdings" folgt das Verb: "Allerdings ist es teuer".'),
  },
  {
    id: 'b2-adverbiale-ergaenzungen', level: 'B2',
    title: t('قیدهای n-Deklination و صفت‌های قیدی', 'N-Declension and Adverbial Adjectives', 'n-Deklination und adverbiale Adjektive'),
    summary: t('der Student → den Studenten; adverbs without endings.', 'der Student → den Studenten; adverbs take no endings.', 'der Student → den Studenten; Adverbien ohne Endung.'),
    explanation: t(
      'اسم‌های مذکر ضعیف (n-Deklination) در همه‌ی حالت‌ها جز Nominativ مفرد «-en/-n» می‌گیرند: der Student → den/dem/des Studenten; der Name → den Namen; der Mensch → den Menschen; der Nachbar → den Nachbarn; der Herr → den Herrn; der Junge → den Jungen. گروه‌های اصلی: اسم‌های پایان‌یافته به «-e» (der Junge, der Kollege)، «-ent/-ant/-ist/-or/-at» (der Student, der Praktikant, der Polizist, der Direktor, der Diplomat)، و بعضی واژه‌های خاص (der Mensch, der Herr, der Nachbar, der Bauer, der Bär). اسم‌های مختوم به «-e» مؤنث (die Studentin) پایان «-nen» می‌گیرند: den Studentinnen. صفت‌های قیدی بدون تغییر: Er spricht schnell. Das ist sehr gut. صفت‌های قیدی می‌توانند جمله‌ی اصلی را آغاز کنند: Schnell lief er nach Hause. تفاوت صفت و قید در آلمانی مهم است: «Der schnelle Zug» (صفت) در مقابل «Der Zug fährt schnell» (قید).',
      'Weak masculine nouns take -en/-n in every case except the nominative singular: der Student → den Studenten. Main groups: nouns in -e (der Junge), -ent/-ant/-ist/-or/-at (der Student, der Polizist), and a few special ones (der Mensch, der Herr, der Nachbar). Adverbial adjectives take no endings.',
      'Schwache Maskulina erhalten -en/-n in allen Kasus außer Nominativ Singular: der Student → den Studenten. Hauptgruppen: Nomen auf -e (der Junge), -ent/-ant/-ist/-or/-at (der Student, der Polizist) und einige besondere (der Mensch, der Herr, der Nachbar). Adverbiale Adjektive bleiben endungslos.',
    ),
    examples: [
      { german: 'Ich habe den Studenten gestern gesehen.', fa: 'دیروز دانشجو را دیدم.', en: 'I saw the student yesterday.', de: 'Ich habe den Studenten gestern gesehen.' },
      { german: 'Der Zug fährt sehr schnell.', fa: 'قطار خیلی سریع حرکت می‌کند.', en: 'The train goes very fast.', de: 'Der Zug fährt sehr schnell.' },
      { german: 'Schnell lief er nach Hause.', fa: 'به‌سرعت به خانه دوید.', en: 'Quickly he ran home.', de: 'Schnell lief er nach Hause.' },
    ],
    exercise: { prompt: t('جای خالی: Ich helfe dem ___. (der Kollege)', 'Fill in: I help the ___. (colleague)', 'Lücke: Ich helfe dem ___. (der Kollege)'), options: ['Kollege', 'Kollegen', 'Kolleges', 'Kolleg'], answer: 1, explain: t('n-Deklination در Dativ: dem Kollegen.', 'n-declension in dative: dem Kollegen.', 'n-Deklination im Dativ: dem Kollegen.') },
    tip: t('خطای رایج: «Ich sehe den Student» — باید «den Studenten».', 'Common mistake: "Ich sehe den Student" — it must be "den Studenten".', 'Häufiger Fehler: "Ich sehe den Student" – richtig ist "den Studenten".'),
  },
  {
    id: 'b2-verben-mit-praepositionen', level: 'B2',
    title: t('فعل‌های با حرف اضافه‌ی ثابت و ساخت wo-/da-', 'Verbs with Fixed Prepositions and wo-/da- Compounds', 'Verben mit festen Präpositionen und wo-/da-Verbindungen'),
    summary: t('sich freuen auf/über, bestehen aus/auf — ظرافت‌های معنایی.', 'sich freuen auf/über, bestehen aus/auf — semantic nuances.', 'sich freuen auf/über, bestehen aus/auf – Bedeutungsnuancen.'),
    explanation: t(
      'بسیاری از فعل‌ها حرف اضافه‌ی ثابت و حالت مشخص دارند: sich freuen auf + Akk (پیش‌بینی شوق‌آور آینده) در مقابل sich freuen über + Akk (شادی از چیزی که رخ داده)؛ sich interessieren für + Akk؛ sich erinnern an + Akk؛ sich kümmern um + Akk؛ sich beschäftigen mit + Dat؛ abhängen von + Dat؛ bestehen aus + Dat (تشکیل شدن از) در مقابل bestehen auf + Dat (اصرار داشتن بر)؛ denken an + Akk؛ warten auf + Akk؛ teilnehmen an + Dat؛ sich entscheiden für + Akk؛ überreden zu + Dat؛ bitten um + Akk؛ helfen bei + Dat؛ schreiben an + Akk. پرسش با «wo(r)- + حرف اضافه»: Worauf freust du dich? پاسخ با «da(r)- + حرف اضافه»: Ich freue mich darauf. برای اشخاص: Auf wen wartest du? در این ساخت‌ها ضمیر شخصی با حرف اضافه ترکیب می‌شود: für mich, auf dich, mit ihm, bei uns. یادگیری این فعل‌ها با حرف اضافه‌ی درست، برای آزمون‌های B2/C1 حیاتی است.',
      'Many verbs take a fixed preposition and case: sich freuen auf (future anticipation) vs. sich freuen über (present joy); sich erinnern an; sich kümmern um; abhängen von; bestehen aus (consist of) vs. bestehen auf (insist on). Ask with wo(r)- + preposition and answer with da(r)-. For people use preposition + pronoun.',
      'Viele Verben haben eine feste Präposition und einen festen Kasus: sich freuen auf (Zukunft) vs. sich freuen über (Gegenwart); sich erinnern an; sich kümmern um; abhängen von; bestehen aus (bestehen aus) vs. bestehen auf (beharren auf). Fragen mit wo(r)- + Präposition, antworten mit da(r)-. Bei Personen: Präposition + Pronomen.',
    ),
    examples: [
      { german: 'Ich freue mich auf das Wochenende.', fa: 'بی‌صبرانه منتظر تعطیلات آخر هفته‌ام.', en: 'I am looking forward to the weekend.', de: 'Ich freue mich auf das Wochenende.' },
      { german: 'Das Ergebnis hängt von deiner Vorbereitung ab.', fa: 'نتیجه به آمادگی تو بستگی دارد.', en: 'The result depends on your preparation.', de: 'Das Ergebnis hängt von deiner Vorbereitung ab.' },
      { german: 'Sie bestehen auf ihrer Meinung.', fa: 'آن‌ها بر نظر خود اصرار دارند.', en: 'They insist on their opinion.', de: 'Sie bestehen auf ihrer Meinung.' },
    ],
    exercise: { prompt: t('جای خالی: Ich interessiere mich ___ Musik.', 'Fill in: I am interested ___ music.', 'Lücke: Ich interessiere mich ___ Musik.'), options: ['auf', 'an', 'für', 'mit'], answer: 2, explain: t('sich interessieren für + Akk.', 'sich interessieren für + accusative.', 'sich interessieren für + Akkusativ.') },
    tip: t('خطای رایج: «Ich freue mich über das Wochenende» به معنای شوق آینده. برای آینده: «auf».', 'Common mistake: "Ich freue mich über das Wochenende" for future anticipation. Use "auf".', 'Häufiger Fehler: "Ich freue mich über das Wochenende" für die Zukunft. Richtig: "auf".'),
  },
  {
    id: 'b2-redemittel', level: 'B2',
    title: t('عبارت‌های گفتاری و استدلالی در نوشتار رسمی', 'Discourse Markers in Formal Writing', 'Redemittel für formelles Schreiben'),
    summary: t('Einleitung، Hauptteil، Schluss — قالب‌های آماده‌ی آزمون.', 'Introduction, body, conclusion — exam-ready templates.', 'Einleitung, Hauptteil, Schluss – prüfungsfertige Bausteine.'),
    explanation: t(
      'در آزمون‌های B2/C1 (ÖSD, Goethe, telc) استفاده از Redemittel مناسب نمره‌ی «تنوع زبانی» را بالا می‌برد. آغاز: «In diesem Text geht es um ...»، «Der vorliegende Artikel behandelt das Thema ...»، «Viele Menschen sind der Meinung, dass ...». بیان نظر: «Meiner Meinung nach ...»، «Ich bin davon überzeugt, dass ...»، «Aus meiner Sicht ...». موافقت/مخالفت: «Ich stimme ... zu»، «Das sehe ich ähnlich»، «Dem widerspreche ich». ارائه‌ی دلایل: «Ein wichtiger Grund dafür ist ...»، «Hinzu kommt, dass ...»، «Nicht zuletzt ...». مثال: «Zum Beispiel ...»، «Ein Beispiel dafür ist ...». نتیجه‌گیری: «Zusammenfassend lässt sich sagen, dass ...»، «Abschließend möchte ich betonen ...». در نامه‌های رسمی: «Sehr geehrte Damen und Herren»، «Ich schreibe Ihnen bezüglich ...»، «Für Rückfragen stehe ich Ihnen gern zur Verfügung»، «Mit freundlichen Grüßen». در نامه‌های غیررسمی: «Hallo», «Liebe Grüße».',
      'In B2/C1 exams suitable discourse markers raise the mark for range. Introduction: "In diesem Text geht es um ...". Opinion: "Meiner Meinung nach ...", "Ich bin davon überzeugt, dass ...". Reasons: "Ein wichtiger Grund dafür ist ...", "Hinzu kommt, dass ...". Conclusion: "Zusammenfassend lässt sich sagen, dass ...". Formal letters: "Sehr geehrte Damen und Herren", "Mit freundlichen Grüßen".',
      'In B2/C1-Prüfungen (ÖSD, Goethe, telc) steigern passende Redemittel die Note für Ausdrucksvielfalt. Einleitung: "In diesem Text geht es um ...". Meinung: "Meiner Meinung nach ...", "Ich bin davon überzeugt, dass ...". Gründe: "Ein wichtiger Grund dafür ist ...", "Hinzu kommt, dass ...". Schluss: "Zusammenfassend lässt sich sagen, dass ...". Formelle Briefe: "Sehr geehrte Damen und Herren", "Mit freundlichen Grüßen".',
    ),
    examples: [
      { german: 'Meiner Meinung nach sollte man mehr in die Bildung investieren.', fa: 'به نظر من باید بیشتر در آموزش سرمایه‌گذاری شود.', en: 'In my opinion one should invest more in education.', de: 'Meiner Meinung nach sollte man mehr in die Bildung investieren.' },
      { german: 'Zusammenfassend lässt sich sagen, dass das Projekt erfolgreich war.', fa: 'در مجموع می‌توان گفت که پروژه موفق بود.', en: 'In summary, it can be said that the project was successful.', de: 'Zusammenfassend lässt sich sagen, dass das Projekt erfolgreich war.' },
      { german: 'Hinzu kommt, dass die Kosten stark gestiegen sind.', fa: 'علاوه بر این، هزینه‌ها به‌شدت افزایش یافته‌اند.', en: 'In addition, the costs have risen sharply.', de: 'Hinzu kommt, dass die Kosten stark gestiegen sind.' },
    ],
    exercise: { prompt: t('برای پایان‌بندی نامه‌ی رسمی کدام مناسب است؟', 'Which is suitable to close a formal letter?', 'Welche Grußformel passt zu einem formellen Brief?'), options: ['Liebe Grüße', 'Mit freundlichen Grüßen', 'Alles Liebe', 'Bis bald'], answer: 1, explain: t('در نامه‌ی رسمی: Mit freundlichen Grüßen.', 'Formal letters: Mit freundlichen Grüßen.', 'Formeller Brief: Mit freundlichen Grüßen.') },
    tip: t('خطای رایج: استفاده از «Liebe Grüße» در نامه‌ی رسمی به اداره یا دانشگاه. برای این نامه‌ها «Mit freundlichen Grüßen».', 'Common mistake: "Liebe Grüße" in a formal letter to an authority or university. Use "Mit freundlichen Grüßen".', 'Häufiger Fehler: "Liebe Grüße" in einem formellen Brief an Behörden oder Universitäten. Richtig: "Mit freundlichen Grüßen".'),
  },
  {
    id: 'b2-futur2-vermutung', level: 'B2',
    title: t('Futur II و بیان احتمال درباره‌ی گذشته', 'Futur II and Expressing Probability About the Past', 'Futur II und Vermutungen über die Vergangenheit'),
    summary: t('Er wird angekommen sein — احتمال قطعی درباره‌ی گذشته.', 'Er wird angekommen sein — strong probability about the past.', 'Er wird angekommen sein – starke Vermutung über die Vergangenheit.'),
    explanation: t(
      'Futur II با «werden + Partizip II + haben/sein» ساخته می‌شود و دو کاربرد دارد: ۱) بیان عملی که تا زمانی در آینده کامل شده است: Bis morgen werde ich die Arbeit beendet haben. ۲) بیان احتمال درباره‌ی گذشته: Er wird wohl krank gewesen sein (احتمالاً بیمار بوده است). این کاربرد دوم در آزمون‌های B2/C1 پرتکرار است. برای احتمال در گذشته با افعال وجهی: Er muss krank gewesen sein (قطعاً بیمار بوده)، Er könnte krank gewesen sein (ممکن است بیمار بوده باشد)، Er dürfte krank gewesen sein (احتمالاً). «wohl» احتمال را ملایم می‌کند: Er wird wohl zu Hause sein. ساخت‌های مشابه: «Es könnte sein, dass ...»، «Es ist möglich, dass ...»، «Möglicherweise ...». تفاوت با Konjunktiv II: «Er wäre gekommen» (غیرواقعی: اگر می‌توانست می‌آمد) در مقابل «Er wird gekommen sein» (احتمال: احتمالاً آمده).',
      'Futur II is formed with werden + Partizip II + haben/sein and has two uses: an action completed by a future time (Bis morgen werde ich die Arbeit beendet haben), and a strong probability about the past (Er wird wohl krank gewesen sein). Modals also express past probability: muss/könnte/dürfte ... gewesen sein.',
      'Futur II wird mit werden + Partizip II + haben/sein gebildet und hat zwei Funktionen: eine bis zu einem Zeitpunkt in der Zukunft abgeschlossene Handlung (Bis morgen werde ich die Arbeit beendet haben) und eine starke Vermutung über die Vergangenheit (Er wird wohl krank gewesen sein). Modalverben drücken ebenfalls Vergangenheitsvermutung aus: muss/könnte/dürfte ... gewesen sein.',
    ),
    examples: [
      { german: 'Er wird wohl krank gewesen sein.', fa: 'احتمالاً بیمار بوده است.', en: 'He was probably ill.', de: 'Er wird wohl krank gewesen sein.' },
      { german: 'Bis nächste Woche werde ich das Buch gelesen haben.', fa: 'تا هفته‌ی آینده کتاب را خوانده‌ام.', en: 'By next week I will have read the book.', de: 'Bis nächste Woche werde ich das Buch gelesen haben.' },
      { german: 'Sie muss zu Hause gewesen sein.', fa: 'او قطعاً خانه بوده است.', en: 'She must have been at home.', de: 'Sie muss zu Hause gewesen sein.' },
    ],
    exercise: { prompt: t('«احتمالاً رسیده است» کدام است؟', 'Which means "he has probably arrived"?', 'Welches bedeutet "er ist wohl angekommen"?'), options: ['Er ist angekommen.', 'Er wird angekommen sein.', 'Er wäre angekommen.', 'Er kommt an.'], answer: 1, explain: t('Futur II برای احتمال: wird angekommen sein.', 'Futur II for probability: wird angekommen sein.', 'Futur II für Vermutung: wird angekommen sein.') },
    tip: t('خطای رایج: «Er wird angekommen haben» برای فعل‌های حرکتی. فعل‌های حرکتی با «sein» ساخته می‌شوند: wird angekommen sein.', 'Common mistake: "Er wird angekommen haben" for verbs of movement. Movement verbs take sein: wird angekommen sein.', 'Häufiger Fehler: "Er wird angekommen haben" bei Bewegungsverben. Bewegungsverben mit sein: wird angekommen sein.'),
  },
  {
    id: 'b2-passiv-alternativen', level: 'B2',
    title: t('جایگزین‌های مجهول: man، sich lassen، sich + Infinitiv', 'Alternatives to the Passive: man, sich lassen, sich + Infinitive', 'Passiv-Alternativen: man, sich lassen, sich + Infinitiv'),
    summary: t('Man kann das machen / Das lässt sich machen / Das macht sich gut.', 'Man kann das machen / Das lässt sich machen / Das macht sich gut.', 'Man kann das machen / Das lässt sich machen / Das macht sich gut.'),
    explanation: t(
      'آلمانی‌زبان‌ها اغلب به‌جای مجهول از ساخت‌های دیگر استفاده می‌کنند. ۱) فاعل ناشناس «man»: Man kann das Problem lösen (می‌توان مسئله را حل کرد). ۲) «sich lassen + مصدر» = می‌توان ... : Das Problem lässt sich lösen. Das lässt sich nicht erklären. ۳) «sich + مصدر» با فعل‌های خاص: Das Buch liest sich gut (کتاب خوب خوانده می‌شود)، Die Tür öffnet sich (در باز می‌شود)، Das verkauft sich gut (خوب فروش می‌رود). ۴) ساخت «sein + zu + مصدر» = باید/می‌توان: Die Aufgabe ist zu lösen (تکلیف باید حل شود)، Das ist nicht zu glauben (باورنکردنی است). ۵) صفت‌های پایان‌یافته به «-bar/-lich»: lösbar (قابل حل)، machbar، sichtbar، essbar، verständlich، unglaublich. این جایگزین‌ها در زبان روزمره طبیعی‌تر و در آزمون‌ها نشانه‌ی تسلط‌اند. مقایسه: «Das muss gemacht werden» (مجهول) / «Das ist zu machen» / «Das lässt sich machen» / «Man muss das machen».',
      'German often replaces the passive: man (Man kann das lösen), sich lassen + infinitive (Das lässt sich lösen), sich + infinitive (Das Buch liest sich gut), sein + zu + infinitive (Die Aufgabe ist zu lösen), and -bar/-lich adjectives (lösbar, verständlich). These sound more natural in speech and show mastery in exams.',
      'Deutsch ersetzt das Passiv oft: man (Man kann das lösen), sich lassen + Infinitiv (Das lässt sich lösen), sich + Infinitiv (Das Buch liest sich gut), sein + zu + Infinitiv (Die Aufgabe ist zu lösen) und Adjektive auf -bar/-lich (lösbar, verständlich). Diese klingen in der Alltagssprache natürlicher und zeigen in Prüfungen Sicherheit.',
    ),
    examples: [
      { german: 'Das Problem lässt sich leicht lösen.', fa: 'مسئله به‌راحتی حل می‌شود.', en: 'The problem can be solved easily.', de: 'Das Problem lässt sich leicht lösen.' },
      { german: 'Das Buch liest sich sehr gut.', fa: 'کتاب خیلی خوب خوانده می‌شود.', en: 'The book reads very well.', de: 'Das Buch liest sich sehr gut.' },
      { german: 'Diese Aufgabe ist nicht zu schaffen.', fa: 'این کار از عهده برنمی‌آید.', en: 'This task cannot be managed.', de: 'Diese Aufgabe ist nicht zu schaffen.' },
    ],
    exercise: { prompt: t('جای خالی: Das ___ sich nicht erklären.', 'Fill in: That ___ be explained.', 'Lücke: Das ___ sich nicht erklären.'), options: ['lässt', 'lässt sich', 'ist', 'wird'], answer: 0, explain: t('sich lassen + مصدر: Das lässt sich nicht erklären.', 'sich lassen + infinitive: Das lässt sich nicht erklären.', 'sich lassen + Infinitiv: Das lässt sich nicht erklären.') },
    tip: t('خطای رایج: «Das lässt sich nicht erklären werden» — ترکیب اشتباه مجهول و lassen.', 'Common mistake: "Das lässt sich nicht erklären werden" — mixing passive and lassen incorrectly.', 'Häufiger Fehler: "Das lässt sich nicht erklären werden" – falsche Mischung aus Passiv und lassen.'),
  },
  {
    id: 'b2-satzbau-komplex', level: 'B2',
    title: t('ساختار جمله‌ی پیچیده: Mittelfeld، قیدهای ترتیب، تأکید', 'Complex Sentence Structure: Mittelfeld, Adverb Order, Emphasis', 'Komplexer Satzbau: Mittelfeld, Adverbstellung, Betonung'),
    summary: t('ترتیب قیدها: زمان → علت → مکان → نحوه؛ تأکید با آغاز جمله.', 'Adverb order: time → cause → place → manner; emphasis by fronting.', 'Adverbstellung: Zeit → Grund → Ort → Art; Betonung durch Vorfeld.'),
    explanation: t(
      'در جمله‌ی آلمانی، «Mittelfeld» (بخش میانی بین فعل و انتها) ترتیب معینی دارد. قیدهای مکانی و زمانی: زمان پیش از مکان (Er fährt morgen nach Berlin). ترتیب تقریبی قیدها: زمان (wann) → علت (warum) → مکان (wo) → نحوه (wie). مثال: Er geht heute wegen der Prüfung schnell in die Bibliothek. اما این ترتیب ثابت نیست و با تأکید تغییر می‌کند. آغاز جمله با هر عنصری می‌تواند آن را برجسته کند: «In Berlin wohne ich» (تأکید بر مکان). «Gestern habe ich ihn gesehen» (تأکید بر زمان). مفعول‌های اسمی‌شده (ضمیر) جایگاه ثابت دارند: ضمیر مفعولی پیش از مفعول اسمی می‌آید: Ich gebe es ihm. مفعول Dativ پیش از مفعول Akkusativ: Ich gebe dem Mann das Buch. اگر Akkusativ ضمیر باشد، قبل از Dativ: Ich gebe es dem Mann. «نفی» با «nicht» معمولاً پیش از عنصر نفی‌شده می‌آید: Ich habe das Buch nicht gelesen (نه اینکه کتاب را نخواندم).',
      'In the Mittelfeld the approximate order of adverbials is time → cause → place → manner, though emphasis can change it. Any element can be fronted for emphasis. Pronouns come before full nouns; dative before accusative, unless the accusative is a pronoun. "nicht" stands before the negated element.',
      'Im Mittelfeld gilt die ungefähre Reihenfolge Zeit → Grund → Ort → Art, kann aber durch Betonung variieren. Jedes Element kann ins Vorfeld rücken. Pronomen stehen vor Nomen; Dativ vor Akkusativ, außer der Akkusativ ist ein Pronomen. "nicht" steht vor dem negierten Element.',
    ),
    examples: [
      { german: 'Gestern habe ich ihn im Kino gesehen.', fa: 'دیروز او را در سینما دیدم.', en: 'Yesterday I saw him at the cinema.', de: 'Gestern habe ich ihn im Kino gesehen.' },
      { german: 'Ich habe es ihm nicht gesagt.', fa: 'من این را به او نگفتم.', en: 'I did not tell him.', de: 'Ich habe es ihm nicht gesagt.' },
      { german: 'In Berlin wohne ich schon seit drei Jahren.', fa: 'در برلین سه سال است که زندگی می‌کنم.', en: 'In Berlin I have been living for three years.', de: 'In Berlin wohne ich schon seit drei Jahren.' },
    ],
    exercise: { prompt: t('ترتیب درست کدام است؟', 'Which order is correct?', 'Welche Reihenfolge ist richtig?'), options: ['Ich habe nicht es ihm gesagt.', 'Ich habe es ihm nicht gesagt.', 'Ich habe ihm nicht es gesagt.', 'Ich habe es nicht ihm gesagt.'], answer: 1, explain: t('ضمیر Akkusativ (es) پیش از Dativ (ihm) و «nicht» پیش از فعل: es ihm nicht gesagt.', 'Accusative pronoun (es) before dative (ihm), and "nicht" before the final verb.', 'Akkusativpronomen (es) vor Dativ (ihm), "nicht" vor dem Partizip.') },
    tip: t('خطای رایج: «Ich habe nicht das Buch gelesen» با معنای «کتاب را نخواندم». شکل طبیعی‌تر: «Ich habe das Buch nicht gelesen».', 'Common mistake: "Ich habe nicht das Buch gelesen" for "I did not read the book". More natural: "Ich habe das Buch nicht gelesen".', 'Häufiger Fehler: "Ich habe nicht das Buch gelesen" für "das Buch nicht gelesen". Natürlicher: "Ich habe das Buch nicht gelesen".'),
  },
