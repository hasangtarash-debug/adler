// ─────────────────────────────────────────────────────────────
// ادغام کلاس‌های شرطی بدون وابستگی خارجی
// ─────────────────────────────────────────────────────────────
export type Cls = string | false | null | undefined;

export function cn(...parts: Cls[]): string {
  return parts.filter(Boolean).join(' ');
}
