# جرد المسارات الكامل — مُعاد

> آخر تحديث: 2026-02-20

| المسار (Route) | اسم الصفحة | النوع | الحالة | القسم (Anchor) | ملاحظات |
|---|---|---|---|---|---|
| `/` | الصفحة الرئيسية | Landing (Single Page) | Public | — | صفحة واحدة تحتوي جميع الأقسام |
| `/#hero` | البطل | Hero | Public | `#hero` | CTA رئيسي → واتساب |
| `/#about` | من نحن | Content Section | Public | `#about` | التحدي والحل |
| `/#vision` | الأساس | Content Section | Public | `#vision` | الرؤية، الرسالة، القيم |
| `/#revenue` | نموذج العمل | Content Section | Public | `#revenue` | ٣ مصادر ربحية |
| `/#steps` | المسار | Content Section | Public | `#steps` | ٩ خطوات منضبطة |
| `/#auctions` | المزايدات | Content Section | Public | `#auctions` | مغلقة ومفتوحة |
| `/#demolition` | الهدم والحفر | Content Section | Public | `#demolition` | ٣ بطاقات |
| `/#crowdfunding` | التمويل | Content Section | Public | `#crowdfunding` | إحصائيات + إخلاء مسؤولية |
| `/#safety` | الأمان | Interactive Section | Public | `#safety` | سيناريوهان + toggle |
| `/#journey` | رحلتك | Content Section | Public | `#journey` | ٥ خطوات استثمارية |
| `/#governance` | الحوكمة | Content Section | Public | `#governance` | ٦ طبقات حماية |
| `/#community` | المجتمع | Content Section | Public | `#community` | ٤ ركائز |
| `/#faq` | الأسئلة الشائعة | Interactive Section | Public | `#faq` | ٧ أسئلة — Accordion |
| `/#contact` | تواصل | CTA Section | Public | `#contact` | واتساب + بريد + هاتف |
| `/not-found` | صفحة غير موجودة | Error | Public | — | **غير موجودة — يجب إنشاؤها** |

## ملاحظات

- المشروع عبارة عن صفحة واحدة (Single Page) مع تنقل بين الأقسام عبر Anchor Links
- لا توجد مسارات محمية (Protected Routes)
- لا توجد نماذج (Forms) — التواصل عبر روابط خارجية (واتساب، بريد، هاتف)
- لا يوجد `error.tsx` أو `not-found.tsx` أو `loading.tsx` → يجب إنشاؤها
