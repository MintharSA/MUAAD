'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const partners = [
  'هيئة تطوير عسير',
  'شركة تطوير السودة',
  'أسواق عبدالله العثيم',
  'منصة اعتماد',
  'أرامكو',
  'سابك',
  'الحرس الوطني',
  'وزارة الدفاع',
];

function PartnerBadge({ name }: { name: string }) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 bg-bg-secondary border border-silver-800/30 px-7 py-4 rounded-xl mx-3 select-none">
      <div className="w-8 h-8 rounded-lg bg-bg-tertiary border border-silver-800/40 flex items-center justify-center flex-shrink-0">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-silver-500"
        >
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01" />
          <path d="M9 12v.01" />
          <path d="M9 15v.01" />
          <path d="M9 18v.01" />
        </svg>
      </div>
      <span className="text-silver-300 text-[14px] sm:text-[15px] font-medium whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default function PartnersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="bg-bg-primary py-28 md:py-36 lg:py-44 overflow-hidden" ref={ref}>
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 mb-14 md:mb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6 md:mb-8"
        >
          <span className="text-silver-500 text-[11px] sm:text-[13px] tracking-[4px] font-light">
            شركاؤنا
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(24px,3.5vw,38px)] font-bold text-silver-100 text-center leading-[1.35] mb-5 md:mb-7"
        >
          جهات تعاونّا معها
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-silver-400 text-[15px] sm:text-[16px] font-normal max-w-[480px] mx-auto leading-[1.8]"
        >
          نفخر بالعمل مع أبرز الجهات الحكومية والشركات الرائدة في المملكة
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative"
      >
        <div className="absolute inset-y-0 start-0 w-24 md:w-40 bg-gradient-to-l from-transparent to-bg-primary z-10 pointer-events-none" />
        <div className="absolute inset-y-0 end-0 w-24 md:w-40 bg-gradient-to-r from-transparent to-bg-primary z-10 pointer-events-none" />

        <div className="flex animate-[marquee-rtl_35s_linear_infinite] hover:[animation-play-state:paused]">
          {duplicatedPartners.map((partner, i) => (
            <PartnerBadge key={i} name={partner} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
