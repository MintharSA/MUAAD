'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { CROWDFUNDING_STATS } from '@/lib/constants';

function AnimatedNumber({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isVisible, target]);

  return <span>{suffix === '+' ? '+' : ''}{value}{suffix !== '+' ? suffix : ''}</span>;
}

export default function InvestmentSection() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <>
      <section
        className="bg-bg-secondary py-28 md:py-36 lg:py-44"
        ref={statsRef}
      >
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {CROWDFUNDING_STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
                className="text-center relative"
              >
                <div
                  className="text-[36px] sm:text-[40px] md:text-[48px] font-bold text-bronze-200 mb-3 md:mb-4 tracking-tight font-[var(--font-mono)]"
                  style={{ direction: 'ltr', display: 'inline-block' }}
                >
                  <AnimatedNumber target={stat.target || 0} suffix={stat.suffix || ''} isVisible={statsInView} />
                </div>
                <p className="text-silver-400 text-[13px] sm:text-[14px] md:text-[15px] font-normal leading-[1.7] max-w-[200px] mx-auto mt-1">{stat.label}</p>
                {i < CROWDFUNDING_STATS.length - 1 && (
                  <div className="hidden lg:block absolute start-0 top-[15%] bottom-[15%] w-[1px] bg-silver-800" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="investment"
        className="relative overflow-hidden bg-bg-tertiary py-32 md:py-40 lg:py-48"
      >
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10" ref={ref}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-7 md:mb-10"
          >
            <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light uppercase">
              الاستثمار
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(26px,4vw,44px)] font-bold text-silver-100 text-center leading-[1.3] mb-7 md:mb-10"
          >
            استثمر{' '}
            <span className="text-bronze-300">معنا</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-silver-400 text-[15px] sm:text-[17px] font-normal max-w-[600px] mx-auto leading-[1.8]"
          >
            بعد ترسية الفرصة وسداد الضمان، تُطرح الصفقة على منصة التمويل الجماعي المعتمدة. اطّلع على الفرص المتاحة وابدأ استثمارك بثقة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 mt-20 md:mt-28"
          >
            {[
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M9 15l2 2 4-4" />
                  </svg>
                ),
                title: 'فرص موثّقة',
                desc: 'كل فرصة مدعومة بتقارير تقييم ميدانية ودراسات جدوى قابلة للتحميل',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                ),
                title: 'أموالك محمية',
                desc: 'مُعاد تتحمل المخاطرة أولاً — إذا لم يكتمل التمويل تُسترجع أموالك كاملة',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                ),
                title: 'عوائد واضحة',
                desc: 'عائد مستهدف محدد مسبقاً مع جدول زمني واضح لكل صفقة',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-bg-secondary border border-silver-800/30 p-9 sm:p-12 text-center transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-[var(--shadow-bronze)] rounded-xl"
              >
                <div className="w-14 h-14 rounded-xl bg-bronze-900 flex items-center justify-center text-bronze-400 mx-auto mb-7">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-silver-100 mb-4">{item.title}</h3>
                <p className="text-silver-400 text-[14px] leading-[1.8] font-normal">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-20 md:mt-24"
          >
            <Link
              href="/invest"
              className="inline-flex items-center gap-3 px-10 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-[var(--shadow-glow)] rounded-[10px]"
              style={{
                background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                color: 'var(--color-bronze-950)',
              }}
            >
              استعرض الفرص المتاحة
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center text-silver-600 text-[12px] md:text-[13px] mt-10"
          >
            تخضع جميع العمليات للشروط التنظيمية المعتمدة
          </motion.p>
        </div>
      </section>
    </>
  );
}
