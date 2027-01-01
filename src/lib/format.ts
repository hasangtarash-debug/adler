// ─────────────────────────────────────────────────────────────
// ابزارهای قالب‌بندی: ارقام فارسی، انتخاب زبان از شیء سه‌زبانه
// ─────────────────────────────────────────────────────────────
const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** ارقام لاتین را در فارسی به ارقام فارسی تبدیل می‌کند. */
export function faDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** عدد را متناسب با زبان جاری برمی‌گرداند (فارسی → ارقام فارسی). */
export function num(value: string | number, lang: string): string {
  return lang === 'fa' ? faDigits(value) : String(value);
}

/** از یک شیء سه‌زبانه، مقدار زبان جاری را برمی‌دارد. */
export function pickLang<T extends { fa: string; en: string; de: string }>(obj: T, lang: string): string {
  if (lang === 'en') return obj.en;
  if (lang === 'de') return obj.de;
  return obj.fa;
}

/** مبلغ تومان را با جداکننده‌ی هزارگان و ارقام متناسب با زبان برمی‌گرداند. */
export function formatToman(value: number, lang: string): string {
  const grouped = value.toLocaleString('en-US');
  return lang === 'fa' ? faDigits(grouped).replace(/,/g, '٬') : grouped;
}

/** شمارشگرهای لاتین (۰۱، ۰۲...) برای فهرست‌ها */
export function pad2(n: number, lang: string): string {
  const s = n < 10 ? `0${n}` : String(n);
  return num(s, lang);
}
