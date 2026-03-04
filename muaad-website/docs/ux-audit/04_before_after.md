# ملخص التغييرات — قبل وبعد

> آخر تحديث: 2026-02-20

---

## 1. الأداء (Performance)

| البند | قبل | بعد |
|---|---|---|
| تحميل الخطوط | `@import url(...)` من Google CDN — طلب شبكة إضافي يؤخر render | `next/font/google` مع `display: swap` — self-hosted, no CLS |
| Skip link target | `#hero` — لا يتخطى الـ LoadingScreen/Navbar | `#main` — يتخطى مباشرة إلى المحتوى |

## 2. الوصولية (Accessibility)

| البند | قبل | بعد |
|---|---|---|
| Skip link | يشير إلى `#hero` | يشير إلى `#main` + `focus:end-4` (RTL) |
| Mobile menu | لا focus trap, لا إغلاق بـ Escape | Focus trap كامل + Escape + restore focus + `role="dialog"` + `aria-modal` |
| Accordion | بدون `aria-controls` أو IDs | `aria-controls` + `role="region"` + `aria-labelledby` + عناوين h3 |
| Nav links | بدون `aria-current` | `aria-current="true"` للقسم النشط |
| Menu button | `aria-label` ثابت | `aria-label` ديناميكي (فتح/إغلاق) + `aria-controls="mobile-menu"` |
| SafetySection | تبديل بدون إعلان | `aria-live="polite"` على محتوى السيناريو |
| LoadingScreen | بدون role | `role="status"` + `aria-label` |
| Footer links | بدون `aria-label` | `aria-label` وصفي لروابط البريد والهاتف |
| Decorative elements | بدون `aria-hidden` | `aria-hidden="true"` على العناصر الزخرفية |
| Focus ring | غير موجود عالمياً | `:focus-visible` عالمي بلون ذهبي |
| Heading hierarchy | VisionSection بدون h2 | إضافة h2 "الرؤية والقيم" |

## 3. RTL

| البند | قبل | بعد |
|---|---|---|
| Navbar position | `left-0 right-0` | `inset-x-0` (logical) |
| ScrollProgress | `left-0 right-0` | `inset-x-0` (logical) |
| Revenue badge | `left-4` | `start-4` (logical) |
| Skip link | `focus:right-4` | `focus:end-4` (logical) |

## 4. التباين (Contrast)

| العنصر | قبل | بعد | نسبة التباين التقريبية |
|---|---|---|---|
| Hero scroll text | `text-white/40` | `text-white/60` | ~3:1 → ~4.5:1+ |
| Contact info | `text-white/50` | `text-white/70` | ~3.5:1 → ~5:1+ |
| Footer copyright | `text-white/40` | `text-white/60` | ~3:1 → ~4.5:1+ |
| Footer links | `text-white/40` | `text-white/60` | ~3:1 → ~4.5:1+ |
| Footer nav links | `text-white/60` | `text-white/70` | ~4:1 → ~5:1+ |

## 5. كود نظيف

| البند | قبل | بعد |
|---|---|---|
| SafetySection ternary | `active.tone === 'positive' ? 'text-gold' : 'text-gold'` | `'text-gold'` مباشرة |
| GovernanceSection ternary | `i % 2 === 0 ? 'text-gold' : 'text-gold'` | `'text-gold'` مباشرة |
| Footer copyright | بدون سنة | `© {year}` ديناميكي |
| Footer semantics | `<div>` | `role="contentinfo"` + `<address>` |

## 6. صفحات جديدة

| الصفحة | الحالة السابقة | الحالة الحالية |
|---|---|---|
| `not-found.tsx` | غير موجودة — صفحة Next.js افتراضية | صفحة 404 مصمّمة بالعربي مع CTA للرئيسية |
| `error.tsx` | غير موجودة — stack trace خام | صفحة خطأ مع إعادة المحاولة + تفاصيل قابلة للتوسيع |
| `loading.tsx` | غير موجودة | Skeleton بسيط متناسق |

## 7. أدوات الجودة

| الأداة | قبل | بعد |
|---|---|---|
| `eslint-plugin-jsx-a11y` | غير مثبّت | مثبّت + مفعّل مع قواعد recommended |
