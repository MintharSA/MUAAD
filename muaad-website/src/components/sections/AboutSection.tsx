'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const services = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: 'صفقات السكراب',
      desc: 'شراء سكراب بحد سعري محسوب، معالجة المواد، وبيعها بمكسب بعد خصم التكاليف',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M12 6V2" />
          <path d="M6 6V4" />
          <path d="M18 6V4" />
          <path d="M2 10h20" />
        </svg>
      ),
      title: 'صفقات الهدم',
      desc: 'شراء منشأة بغرض الإزالة مع احتساب قيمة السكراب بداخلها وتنفيذ الهدم وبيع المواد',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: 'خدمة الحفر',
      desc: 'تسعير أعمال الحفر كإيراد إضافي مستقل يدفعه صاحب المنشأة عند طلبه',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12l2 2 4-4" />
          <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c1.47 0 2.86.36 4.08.99" />
        </svg>
      ),
      title: 'التقييم والمعاينة',
      desc: 'معاينة ميدانية دقيقة لكل فرصة وتقدير الأوزان والأنواع وقيمة إعادة البيع',
    },
  ];

  return (
    <section id="about" className="bg-bg-secondary py-32 md:py-40 lg:py-48">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-7 md:mb-10"
        >
          <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light uppercase">
            اكتشف
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(26px,4vw,44px)] font-bold text-silver-100 text-center leading-[1.3] mb-7 md:mb-10 flex items-baseline justify-center gap-2"
        >
          <span>ما هو</span>
          <span className="relative inline-block leading-none" style={{ fontSize: '1em' }}>
            <span
              className="absolute inset-x-0 bottom-[4%] h-[38%] bg-accent"
              style={{ borderRadius: '2px' }}
            />
            <span className="relative" style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
              مُعاد
            </span>
          </span>
          <span>؟</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-silver-400 text-[15px] sm:text-[17px] font-normal max-w-[540px] mx-auto leading-[1.8]"
        >
          كيان تشغيلي يحوّل فرص السكراب والهدم إلى صفقات مربحة
          <br className="hidden md:block" />
          عبر تقييم دقيق وحد سعري صارم وإدارة احترافية
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10 mt-20 md:mt-28">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="bg-bg-tertiary border border-silver-800/30 p-9 md:p-12 transition-all duration-300 cursor-default group hover:-translate-y-1 hover:border-border-hover hover:shadow-[var(--shadow-bronze)] rounded-xl"
            >
              <div className="w-11 h-11 rounded-lg bg-bronze-900 flex items-center justify-center text-bronze-400 mb-6">
                {service.icon}
              </div>
              <h3 className="text-silver-100 text-base md:text-lg font-semibold mb-4 leading-[1.4]">{service.title}</h3>
              <p className="text-silver-400 text-[14px] md:text-[15px] font-normal leading-[1.8]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
