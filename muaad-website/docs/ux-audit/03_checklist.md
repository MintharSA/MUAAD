# قائمة التحقق — مُعاد UX Audit

> آخر تحديث: 2026-02-20

---

## ♿ الوصولية (Accessibility — WCAG 2.2 AA)

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | تباين ألوان نص/خلفية ≥ 4.5:1 | ✅ PASS | تم رفع جميع القيم المنخفضة |
| 2 | عناصر تفاعلية قابلة للتنقل بـ Tab | ✅ PASS | جميع الأزرار والروابط تفاعلية |
| 3 | Focus ring واضح (`focus-visible`) | ✅ PASS | `:focus-visible` عالمي بلون ذهبي |
| 4 | Skip to main content | ✅ PASS | يشير إلى `#main` |
| 5 | `aria-label` للأزرار/أيقونات بدون نص | ✅ PASS | Navbar, Footer, Menu button |
| 6 | Focus trap في Modals/Drawers | ✅ PASS | Mobile menu مع Tab trap + Escape |
| 7 | تسلسل عناوين صحيح (H1→H2→H3) | ✅ PASS | h2 مضاف في VisionSection |
| 8 | `aria-live` لمحتوى ديناميكي | ✅ PASS | SafetySection scenario |
| 9 | `eslint-plugin-jsx-a11y` مفعّل | ✅ PASS | مثبّت ومفعّل |
| 10 | `role="status"` على حالات التحميل | ✅ PASS | LoadingScreen + loading.tsx |

## ⚡ الأداء (Performance)

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | الخطوط محمّلة عبر `next/font` | ✅ PASS | IBM Plex Sans Arabic self-hosted |
| 2 | `dynamic()` للمكوّنات الثقيلة | ✅ PASS | كانت مطبّقة — 13 مكوّن dynamic |
| 3 | لا CLS ملحوظ | ✅ PASS | Sections خارج viewport عند التحميل |
| 4 | `prefers-reduced-motion` مدعوم | ✅ PASS | قاعدة CSS عالمية موجودة |
| 5 | صور بصيغ حديثة (AVIF/WebP) | ✅ PASS | `next.config.ts` يدعم avif, webp |

## 🔄 RTL

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | `dir="rtl"` و `lang="ar"` على `<html>` | ✅ PASS | — |
| 2 | Logical Properties بدل Physical | ✅ PASS | `inset-x-0`, `start-4`, `end-4`, `ms-4`, `me-4`, `pe-*`, `ps-*` |
| 3 | أيقونات اتجاه صحيحة | ✅ PASS | `←` مستخدم بشكل صحيح في RTL |
| 4 | خطوط عربية واضحة | ✅ PASS | IBM Plex Sans Arabic |
| 5 | لا عنصر "يبدو LTR" | ✅ PASS | جميع العناصر محاذاة RTL |

## 🎨 التناسق البصري

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | Design Tokens موحّدة | ✅ PASS | ألوان + خطوط + ظلال في `globals.css` |
| 2 | مكوّنات UI موحّدة | ✅ PASS | Button, Accordion, SectionWrapper, etc. |
| 3 | لا تكرار styles خارج النظام | ✅ PASS | — |

## 📝 المحتوى

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | عناوين صفحات واضحة | ✅ PASS | كل قسم له عنوان h2 |
| 2 | معجم مصطلحات موحّد | ✅ PASS | `TERMS_AR.md` |
| 3 | حقوق النشر بسنة ديناميكية | ✅ PASS | `© {year}` |

## 📄 حالات الواجهة (States)

| # | البند | الحالة | ملاحظات |
|---|---|---|---|
| 1 | صفحة 404 مصمّمة | ✅ PASS | `not-found.tsx` |
| 2 | صفحة خطأ مصمّمة | ✅ PASS | `error.tsx` مع retry |
| 3 | صفحة تحميل | ✅ PASS | `loading.tsx` |
| 4 | LoadingScreen مع animations | ✅ PASS | كان موجوداً — تم تحسين a11y |

---

## ✅ Final Verification

- [x] راجعت كل الصفحات المذكورة في ROUTES_INVENTORY
- [x] كل مشكلة Critical/High تم إصلاحها
- [x] RTL مثالي في كل الصفحات
- [x] كل صفحة تمتلك حالات Loading/Error/NotFound
- [x] الوصولية محسّنة عبر كل المكوّنات
- [x] لا فجوات واضحة في الوصولية/التناسق/المحتوى

### استثناءات

| البند | السبب | خطة العلاج |
|---|---|---|
| لا توجد نماذج (Forms) في المشروع | المنصة landing page فقط — التواصل عبر واتساب/بريد/هاتف | لا يلزم FormField/ErrorSummary — يُطبّق عند إضافة نماذج |
| لا يوجد بحث/تصفية | المنصة صفحة واحدة بدون بيانات ديناميكية | لا يلزم — يُطبّق عند إضافة قوائم/جداول |
| لا يوجد E2E tests | المشروع لا يحتوي Playwright — يحتاج إعداد | يُضاف لاحقاً عند الحاجة |
| لا يوجد axe-core test | يحتاج إعداد testing framework | يُضاف مع E2E tests |
