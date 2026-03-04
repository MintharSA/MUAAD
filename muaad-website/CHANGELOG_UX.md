# سجل تغييرات UX — مُعاد

> آخر تحديث: 2026-02-20

---

## v1.0.0 — المراجعة الشاملة الأولى (2026-02-20)

### ⚡ الأداء
- **استبدال Google Fonts CDN بـ `next/font/google`** — تحميل ذاتي للخط IBM Plex Sans Arabic مع `display: swap` لمنع FOIT وتقليل CLS
  - **الملفات:** `src/app/layout.tsx`, `src/app/globals.css`

### ♿ الوصولية
- **إصلاح Skip link** — تحديث من `#hero` إلى `#main` مع إضافة `id="main"` على `<main>`
  - **الملفات:** `src/app/layout.tsx`, `src/app/page.tsx`

- **Focus trap للقائمة المتنقلة** — إضافة Tab trap, Escape to close, restore focus, `role="dialog"`, `aria-modal`, body scroll lock
  - **الملفات:** `src/components/layout/Navbar.tsx`

- **تحسين Accordion** — إضافة `aria-controls`, `role="region"`, `aria-labelledby`, IDs فريدة, عناوين h3 semantic
  - **الملفات:** `src/components/ui/Accordion.tsx`

- **إضافة ARIA attributes** — `aria-label` ديناميكي لزر القائمة, `aria-current` للروابط النشطة, `aria-hidden` للعناصر الزخرفية, `aria-live="polite"` لمحتوى SafetySection الديناميكي
  - **الملفات:** `src/components/layout/Navbar.tsx`, `src/components/sections/SafetySection.tsx`

- **إضافة `role="status"`** على LoadingScreen مع `aria-label`
  - **الملفات:** `src/components/layout/LoadingScreen.tsx`

- **إضافة Focus ring عالمي** — `:focus-visible` بلون ذهبي متسق عبر كل العناصر التفاعلية
  - **الملفات:** `src/app/globals.css`

- **إصلاح تسلسل العناوين** — إضافة h2 "الرؤية والقيم" في VisionSection
  - **الملفات:** `src/components/sections/VisionSection.tsx`

- **تثبيت `eslint-plugin-jsx-a11y`** — مع قواعد recommended في ESLint config
  - **الملفات:** `eslint.config.mjs`, `package.json`

### 🔄 RTL
- **تحويل Physical Properties إلى Logical** — `left-0 right-0` → `inset-x-0`, `left-4` → `start-4`, `focus:right-4` → `focus:end-4`
  - **الملفات:** `src/components/layout/Navbar.tsx`, `src/components/layout/ScrollProgress.tsx`, `src/components/sections/RevenueModelSection.tsx`, `src/app/layout.tsx`

### 🎨 التباين والتصميم
- **رفع نسب التباين** — تحديث جميع قيم الشفافية المنخفضة (`/40` → `/60`, `/50` → `/70`) لتحقيق WCAG AA
  - **الملفات:** `src/components/sections/HeroSection.tsx`, `src/components/sections/ContactSection.tsx`, `src/components/layout/Footer.tsx`

- **إزالة ternary زائدة** — تبسيط شروط CSS بنتيجة واحدة
  - **الملفات:** `src/components/sections/SafetySection.tsx`, `src/components/sections/GovernanceSection.tsx`

- **إضافة حقوق نشر ديناميكية** — `© {year}`
  - **الملفات:** `src/components/layout/Footer.tsx`

- **إضافة `role="contentinfo"`** على Footer
  - **الملفات:** `src/components/layout/Footer.tsx`

### 📄 صفحات جديدة
- **`not-found.tsx`** — صفحة 404 بتصميم متناسق مع رمز عربي (٤٠٤) + CTA للرئيسية
- **`error.tsx`** — صفحة خطأ مع إعادة المحاولة + تفاصيل قابلة للتوسيع + رابط للرئيسية
- **`loading.tsx`** — Skeleton بسيط مع `role="status"` + `aria-label`

### 📚 التوثيق
- إنشاء `docs/ux-audit/ROUTES_INVENTORY.md` — جرد كامل للمسارات
- إنشاء `docs/ux-audit/01_findings.md` — المشاكل المكتشفة مصنّفة بالأولوية
- إنشاء `docs/ux-audit/02_plan.md` — خطة التنفيذ المرتّبة
- إنشاء `docs/ux-audit/03_checklist.md` — قائمة تحقق PASS/FAIL
- إنشاء `docs/ux-audit/04_before_after.md` — ملخص التغييرات
- إنشاء `docs/ux-audit/TERMS_AR.md` — معجم المصطلحات العربي الموحّد
- إنشاء `CHANGELOG_UX.md` — سجل التغييرات التقنية
