'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SECTIONS = [
  {
    title: 'من نحن',
    description: 'خدماتنا وقصتنا في عالم السكراب والهدم',
    href: '#about',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'كيف نعمل',
    description: 'خمس خطوات من الفرصة إلى الإغلاق',
    href: '#how',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'استثمر معنا',
    description: 'فرص استثمارية موثّقة بعوائد واضحة',
    href: '#investment',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    title: 'الأسئلة الشائعة',
    description: 'إجابات واضحة لأكثر الأسئلة تكراراً',
    href: '#faq',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    title: 'تواصل معنا',
    description: 'نسعد بتواصلك — دعنا نبدأ الحوار',
    href: '#contact',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
];

export default function GatewaySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const handleNavigate = (href: string) => {
    if (href.startsWith('#')) {
      document
        .getElementById(href.slice(1))
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-bg-secondary py-14 md:py-16 lg:py-20">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-10 md:mb-12"
        >
          <div className="w-8 h-[1px] bg-bronze-700" />
          <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
            استكشف
          </span>
          <div className="w-8 h-[1px] bg-bronze-700" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {SECTIONS.map((item, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              onClick={() => handleNavigate(item.href)}
              className={`
                group bg-bg-tertiary border border-silver-800/30 rounded-xl p-5 md:p-6
                text-start transition-all duration-300 hover:-translate-y-1
                hover:border-border-hover hover:shadow-[var(--shadow-bronze)] cursor-pointer
                ${i === SECTIONS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
              `}
            >
              <div className="w-10 h-10 rounded-lg bg-bronze-900 flex items-center justify-center text-bronze-400 mb-4 transition-all duration-300 group-hover:bg-bronze-500 group-hover:text-silver-50">
                {item.icon}
              </div>
              <h3 className="text-silver-100 text-[14px] md:text-[15px] font-semibold mb-2 leading-[1.4]">
                {item.title}
              </h3>
              <p className="text-silver-500 text-[12px] md:text-[13px] leading-[1.7] font-normal hidden sm:block">
                {item.description}
              </p>
              <div className="flex items-center gap-1.5 mt-3 text-silver-600 transition-colors duration-300 group-hover:text-bronze-400">
                <span className="text-[11px] font-medium">اكتشف</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transform: 'scaleX(-1)' }}
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
