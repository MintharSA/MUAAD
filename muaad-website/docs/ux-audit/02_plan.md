# خطة التنفيذ — مُعاد UX Audit

> آخر تحديث: 2026-02-20

---

## ترتيب التنفيذ

### ١. اكتشاف المشروع ✅
- [x] مسح شامل للمستودع
- [x] جرد المسارات → `ROUTES_INVENTORY.md`
- [x] توثيق البنية التقنية (Next.js 16, Tailwind v4, Framer Motion)

### ٢. Design Tokens + RTL + الخطوط ✅
- [x] استبدال Google Fonts CDN بـ `next/font/google` (IBM Plex Sans Arabic)
- [x] إضافة CSS variable `--font-arabic` عبر `next/font`
- [x] إضافة `:focus-visible` عالمي بلون ذهبي متسق
- [x] تحويل Physical Properties إلى Logical Properties
  - `left-0 right-0` → `inset-x-0`
  - `left-4` → `start-4`
  - `focus:right-4` → `focus:end-4`
- [x] التحقق من `dir="rtl"` و `lang="ar"` على `<html>`

### ٣. مكوّنات الحالات ✅
- [x] إنشاء `not-found.tsx` (صفحة 404 بتصميم متناسق + CTA)
- [x] إنشاء `error.tsx` (صفحة خطأ مع إعادة المحاولة + تفاصيل قابلة للتوسيع)
- [x] إنشاء `loading.tsx` (skeleton بسيط متسق مع LoadingScreen)

### ٤. إصلاح الوصولية ✅
- [x] تحديث Skip link → يشير إلى `#main` بدل `#hero`
- [x] إضافة `id="main"` على `<main>`
- [x] Focus trap كامل للقائمة المتنقلة (Escape + Tab trap + restore focus)
- [x] إضافة `aria-label` على Navbar, زر القائمة, الروابط
- [x] إضافة `aria-controls` + `role="region"` + IDs على Accordion
- [x] إضافة `aria-live="polite"` على SafetySection (تبديل السيناريوهات)
- [x] إضافة `role="status"` على LoadingScreen
- [x] إضافة `aria-hidden="true"` على العناصر الزخرفية
- [x] إضافة `aria-current` للروابط النشطة في التنقل

### ٥. إصلاح التباين (Contrast) ✅
- [x] رفع `text-white/40` → `text-white/60` (HeroSection scroll indicator)
- [x] رفع `text-white/50` → `text-white/70` (ContactSection, Footer)
- [x] رفع `text-white/40` → `text-white/60` (Footer copyright + links)
- [x] رفع `text-white/60` → `text-white/70` (Footer nav links, contact)

### ٦. تنظيف الكود ✅
- [x] إزالة ternary زائدة في SafetySection (`'text-gold' : 'text-gold'`)
- [x] إزالة ternary زائدة في GovernanceSection
- [x] إضافة h2 مفقود في VisionSection لتسلسل عناوين صحيح
- [x] إضافة `role="contentinfo"` على Footer
- [x] إضافة `<address>` semantics حيث يلزم
- [x] إضافة `© {year}` لحقوق النشر

### ٧. Linting + الأدوات ✅
- [x] تثبيت `eslint-plugin-jsx-a11y`
- [x] إضافته إلى `eslint.config.mjs` مع قواعد recommended

### ٨. التوثيق ✅
- [x] `ROUTES_INVENTORY.md`
- [x] `01_findings.md`
- [x] `02_plan.md` (هذا الملف)
- [x] `03_checklist.md`
- [x] `04_before_after.md`
- [x] `TERMS_AR.md`
- [x] `CHANGELOG_UX.md`
