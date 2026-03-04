# المشاكل المكتشفة — مُعاد UX Audit

> آخر تحديث: 2026-02-20

---

## 1. RTL Issues — مشاكل الاتجاه

### RTL-01: استخدام Physical Properties بدل Logical — Critical
- **المكوّنات المتأثرة:** Navbar, HeroSection, RevenueModelSection, ScrollProgress, NineStepsSection
- **المشكلة:** استخدام `left-0`, `left-4`, `left-1/2`, `-translate-x-1/2` بدل خصائص منطقية
- **الأثر:** عناصر تظهر بمحاذاة LTR في بعض المتصفحات أو عند تبديل الاتجاه
- **الحل:** تحويل كل Physical Properties إلى Logical:
  - `left-0 right-0` → `inset-x-0`
  - `left-4` → `start-4`
  - `left-1/2 -translate-x-1/2` → `left-1/2 -translate-x-1/2` (مركز — مقبول)
  - `ml-4` → `ms-4`, `mr-2` → `me-2`
  - `pl-3` → `ps-3`, `pr-3` → `pe-3`
- **الملفات:**
  - `src/components/layout/Navbar.tsx` (line 40)
  - `src/components/layout/ScrollProgress.tsx` (line 14)
  - `src/components/sections/HeroSection.tsx` (line 107)
  - `src/components/sections/RevenueModelSection.tsx` (line 58: `left-4`)
  - `src/components/sections/AuctionsSection.tsx` (line 105: `←` arrow direction)

### RTL-02: أيقونة الاتجاه في مسار الضمان — Medium
- **المكوّن:** AuctionsSection
- **المشكلة:** استخدام `←` كفاصل بين خطوات الضمان — صحيح لـ RTL لكن يحتاج تأكيد
- **الحل:** تم التأكد أن `←` هو الاتجاه الصحيح RTL (يمين → يسار)

### RTL-03: animations x-axis values — Medium
- **المكوّنات:** AboutSection, AuctionsSection, VisionSection, NineStepsSection mobile
- **المشكلة:** قيم `x: 60` و `x: -60` في الأنيميشن قد لا تنعكس تلقائياً في RTL
- **الحل:** عكس اتجاه x في RTL أو استخدام قيم مناسبة
- **الملفات:** `animations.ts`, multiple section components

---

## 2. Accessibility — مشاكل الوصولية

### A11Y-01: رابط التخطي يشير إلى #hero بدل #main — High
- **المكوّن:** layout.tsx
- **المشكلة:** Skip link يشير إلى `#hero` بدل `<main id="main">` — لن يعمل مع قارئات الشاشة بشكل مثالي
- **الحل:** إضافة `id="main"` على `<main>` وتحديث Skip link

### A11Y-02: القائمة المتنقلة بدون Focus Trap — Critical
- **المكوّن:** Navbar.tsx
- **المشكلة:** القائمة المتنقلة (mobile menu) لا تحتوي على focus trap — يمكن للمستخدم التنقل خارجها بـ Tab
- **الحل:** إضافة focus trap عند فتح القائمة + إرجاع التركيز عند الإغلاق + إغلاق بـ Escape

### A11Y-03: Accordion بدون aria-controls — High
- **المكوّن:** Accordion.tsx
- **المشكلة:** زر الأكورديون لا يحتوي على `aria-controls` يشير إلى معرّف المحتوى
- **الحل:** إضافة `id` للمحتوى و `aria-controls` على الزر

### A11Y-04: تباين ألوان ضعيف — High
- **المكوّنات المتأثرة:** HeroSection, ContactSection, Footer
- **المشكلة:** ألوان مثل `text-white/40`, `text-white/50`, `text-gray-500` على خلفيات داكنة تحقق تباين أقل من 4.5:1
- **الحل:** رفع نسبة الشفافية إلى `/60` أو `/70` كحد أدنى

### A11Y-05: أزرار/روابط بدون نص واضح — Medium
- **المكوّنات:** Footer
- **المشكلة:** روابط البريد والهاتف تفتقر إلى `aria-label` وصفي
- **الحل:** إضافة `aria-label` لكل رابط تواصل

### A11Y-06: تسلسل عناوين غير كامل — Medium
- **المكوّنات:** VisionSection, DemolitionSection
- **المشكلة:** بعض الأقسام تستخدم h3 مباشرة بدون h2 مرئي، أو تقفز من h2 إلى h4
- **الحل:** مراجعة تسلسل العناوين لضمان h1 → h2 → h3 → h4 بدون قفز

### A11Y-07: عدم وجود role="alert" للمحتوى الديناميكي — Medium
- **المكوّن:** SafetySection scenario toggle
- **المشكلة:** تبديل السيناريوهات لا يعلن التغيير لقارئات الشاشة
- **الحل:** إضافة `aria-live="polite"` على حاوية المحتوى المتغيّر

### A11Y-08: LoadingScreen لا تحترم prefers-reduced-motion بالكامل — Medium
- **المكوّن:** LoadingScreen.tsx
- **المشكلة:** شاشة التحميل تُعرض 1.8 ثانية حتى مع تفعيل reduced motion
- **الحل:** إضافة `role="status"` و `aria-label` + تقليل المدة مع reduced motion

---

## 3. Performance — مشاكل الأداء

### PERF-01: تحميل الخطوط عبر Google Fonts CDN بدل next/font — High
- **المكوّن:** globals.css
- **المشكلة:** استخدام `@import url(...)` لتحميل الخط — يضيف طلب شبكة إضافي ويؤخر الـ render
- **الحل:** استخدام `next/font/google` مع IBM Plex Sans Arabic

### PERF-02: عدم وجود صفحات error/not-found/loading — Medium
- **المشكلة:** لا يوجد `error.tsx`, `not-found.tsx`, `loading.tsx` في `/app`
- **الحل:** إنشاء هذه الصفحات بتصميم متناسق مع الـ Design System

### PERF-03: عدم حجز أبعاد لعناصر الأنيميشن — Low
- **المشكلة:** عناصر تظهر بأنيميشن `y: 50` قد تسبب CLS خفيف
- **الحل:** SectionWrapper يستخدم `opacity: 0` مع `y: 50` — مقبول لأن الأقسام خارج viewport عند التحميل

---

## 4. Visual Consistency — التناسق البصري

### VIS-01: تكرار ألوان ternary متطابقة — Low
- **المكوّنات:** SafetySection, GovernanceSection
- **المشكلة:** `${i % 2 === 0 ? 'text-gold' : 'text-gold'}` — شرط بنتيجة واحدة
- **الحل:** تبسيط الكود بإزالة الشرط الزائد

### VIS-02: عدم وجود حالة hover/focus متسقة — Medium
- **المكوّنات:** جميع العناصر التفاعلية
- **المشكلة:** بعض الأزرار تفتقر إلى `focus-visible` ring واضح
- **الحل:** إضافة `focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2` عالمياً

---

## 5. Content Design — المحتوى

### CD-01: عنوان Tab غير ديناميكي — Low
- **المشكلة:** عنوان الصفحة ثابت — لا يتغير مع القسم الحالي
- **الحل:** مقبول لصفحة واحدة

### CD-02: عدم وجود Footer بسنة حقوق النشر الحالية — Low
- **المكوّن:** Footer.tsx
- **المشكلة:** "جميع الحقوق محفوظة" بدون سنة
- **الحل:** إضافة `© {new Date().getFullYear()}`

---

## 6. States Coverage — تغطية الحالات

### STATE-01: عدم وجود not-found.tsx — High
- **المشكلة:** زيارة مسار غير موجود تعرض صفحة Next.js الافتراضية
- **الحل:** إنشاء `not-found.tsx` بتصميم متناسق

### STATE-02: عدم وجود error.tsx — High
- **المشكلة:** أي خطأ runtime يعرض شاشة خطأ افتراضية غير مصمّمة
- **الحل:** إنشاء `error.tsx` مع زر إعادة المحاولة

---

## ملخص الأولويات

| الأولوية | العدد | الحالة |
|---|---|---|
| Critical | 2 | يجب إصلاحها فوراً |
| High | 6 | يجب إصلاحها |
| Medium | 7 | مهمة |
| Low | 4 | تحسينات |
