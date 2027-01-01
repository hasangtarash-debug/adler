// ─────────────────────────────────────────────────────────────
// Web3Forms — ارسال فرم‌ها به ایمیل بدون بک‌اند
// راهنما: README → بخش «Web3Forms»
// ─────────────────────────────────────────────────────────────
export const FORMS = {
  accessKey: 'c9630a25-fef5-475f-8ba1-75360aeffece',
  endpoint: 'https://api.web3forms.com/submit',
} as const;

export type FormPayload = Record<string, string | number | boolean | undefined>;

/** ارسال فرم به Web3Forms؛ honeypot در صورت پر بودن، ارسال را متوقف می‌کند. */
export async function submitToWeb3Forms(payload: FormPayload): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(FORMS.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: FORMS.accessKey,
        from_name: 'Adler Academy',
        subject: `Adler — ${payload.subject ?? 'New submission'}`,
        ...payload,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.success !== false) return { ok: true, message: 'ok' };
    return { ok: false, message: data?.message || 'Web3Forms error' };
  } catch (e) {
    return { ok: false, message: (e as Error).message || 'network error' };
  }
}
