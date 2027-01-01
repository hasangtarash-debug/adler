# ادلر | Adler Academy

وب‌سایت آکادمی زبان آلمانی «ادلر» برای فارسی‌زبانان — تری‌لینگوال (فارسی / انگلیسی / آلمانی) با رابط RTL/LTR.

## فناوری‌ها
- Vite + React 18 + TypeScript
- Three.js (@react-three/fiber، drei، postprocessing) برای صحنه سینمایی قلعه و شوالیه با پرچم دارای شیدر باد
- GSAP + Lenis برای انیمیشن و اسکرول نرم
- Tailwind CSS، react-i18next، react-hook-form + zod، react-helmet-async

## اجرای محلی
```bash
npm install
npm run dev
```

## بررسی و ساخت
```bash
npm run typecheck
npm run build      # خروجی در پوشه dist
npm run preview
```

## انتشار روی GitHub Pages
1. مخزن را روی GitHub بالا ببرید (شاخه `main`).
2. در تنظیمات مخزن: Settings → Pages → Source: **GitHub Actions**.
3. هر push روی `main` به‌صورت خودکار با `.github/workflows/deploy.yml` ساخته و منتشر می‌شود.
4. آدرس نهایی: `https://<username>.github.io/<repo>/`

اگر نام مخزن را تغییر دادید، متغیر `VITE_BASE` (مثلاً `/my-repo/`) را تنظیم کنید؛ پیش‌فرض `/adler/` است.

## فرم‌ها (Web3Forms)
تمام فرم‌های تماس و خبرنامه از طریق سرویس Web3Forms ارسال می‌شوند. کلید دسترسی در `src/config/forms.config.ts` قرار دارد:

```
access_key: c9630a25-fef5-475f-8ba1-75360aeffece
```

اگر کلید را عوض کردید، به داشبورد Web3Forms بروید و ایمیل مقصد را به‌روزرسانی کنید. فرم‌ها دارای فیلد تله‌ی (honeypot) ضدربات و اعتبارسنجی سمت کلاینت با zod هستند.

## ساختار پروژه
```
src/
  components/     ui، layout و sections (بخش‌های صفحه)
  config/         site، forms، levels، i18n
  data/           محتوای گرامر، آزمون تعیین سطح، ÖSD، مشاوره، اساتید، نظرات، سوالات متداول، وبلاگ
  locales/        fa.json، en.json، de.json
  hooks/          useLenis، useSound، ...
  lib/            format، cn، gsap، audio
  shaders/        شیدر پرچم
  three/          صحنه سه‌بعدی هیرو
```

## محتوا
بخش‌های اصلی: هیرو، داستان هفت‌پرده‌ای، سطوح A1–C1، گرامر، آمادگی ÖSD، آزمون تعیین سطح ۲۵ سؤالی، مشاوره تحصیلی آلمان، اساتید، نظرات زبان‌آموزان، سوالات متداول، وبلاگ، خبرنامه و تماس.

ویرایش محتوا در `src/data/*.ts` و ترجمه‌ها در  `src/locales/*.json` انجام می‌شود؛ کلیدهای سه فایل باید هم‌تراز بمانند.
