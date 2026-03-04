'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/lib/constants';

const FEATURED = PROJECTS.slice(0, 4);

const TYPE_CONFIG: Record<string, { gradient: string; accent: string; icon: ReactNode }> = {
  'سكراب': {
    gradient: 'from-bronze-500/15 to-transparent',
    accent: 'text-bronze-300',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  'هدم': {
    gradient: 'from-silver-400/10 to-transparent',
    accent: 'text-silver-300',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" /><path d="M12 6V2" /><path d="M6 6V4" /><path d="M18 6V4" /><path d="M2 10h20" />
      </svg>
    ),
  },
  'حفر': {
    gradient: 'from-accent/10 to-transparent',
    accent: 'text-accent-soft',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><path d="M8 5l4-3 4 3" />
      </svg>
    ),
  },
};

export default function PortfolioShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative bg-bg-primary py-32 md:py-40 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 start-0 w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, rgba(173, 107, 56, 0.1) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute bottom-0 end-0 w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at 70% 80%, rgba(161, 161, 170, 0.04) 0%, transparent 50%)',
          }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[10%] end-[8%] w-[300px] h-[300px] border border-silver-800/10 rounded-full hidden lg:block"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-[15%] start-[5%] w-[200px] h-[200px] border border-bronze-800/10 rounded-full hidden lg:block"
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-7 md:mb-10"
        >
          <div className="w-10 h-[1px] bg-bronze-700" />
          <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
            أعمالنا
          </span>
          <div className="w-10 h-[1px] bg-bronze-700" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(26px,4.5vw,48px)] font-bold text-silver-100 text-center leading-[1.3] mb-5 md:mb-7"
        >
          مشاريع حوّلنا فيها
          <br />
          <span className="text-accent">السكراب إلى أرباح</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-silver-400 text-[15px] sm:text-[17px] max-w-[520px] mx-auto leading-[1.8] mb-16 md:mb-24"
        >
          من مصانع الدمام إلى محطات ينبع — سجلّ من الإنجازات يتحدث عن نفسه
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 mb-16 md:mb-24">
          {FEATURED.map((project, i) => {
            const config = TYPE_CONFIG[project.type] || TYPE_CONFIG['سكراب'];
            const isLarge = i === 0 || i === 3;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className={`
                  group relative rounded-2xl overflow-hidden cursor-pointer
                  transition-all duration-500 hover:-translate-y-1
                  ${isLarge ? 'md:col-span-7' : 'md:col-span-5'}
                  ${i === 0 ? 'md:row-span-1' : ''}
                `}
              >
                <Link href="/portfolio" className="block">
                  <div className="relative bg-bg-secondary backdrop-blur-sm border border-silver-800/20 rounded-2xl p-7 sm:p-9 min-h-[220px] md:min-h-[260px] flex flex-col justify-between transition-all duration-500 group-hover:border-bronze-700/30 group-hover:bg-bg-elevated">
                    <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                    <div className="relative z-10 flex items-start justify-between mb-6">
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-medium tracking-wide border rounded-full bg-bg-tertiary border-silver-800/30 ${config.accent}`}>
                        {config.icon}
                        {project.type}
                      </span>
                      <span className="text-silver-800 text-[48px] sm:text-[56px] font-bold leading-none opacity-30 group-hover:opacity-40 transition-opacity duration-500" style={{ direction: 'ltr' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-silver-100 text-[17px] sm:text-[19px] font-semibold mb-3 leading-[1.4] group-hover:text-bronze-200 transition-colors duration-300">
                        {project.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 text-silver-500 text-[13px]">
                        <span className="flex items-center gap-1.5">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          {project.location}
                        </span>
                        {project.value && (
                          <span className="flex items-center gap-1.5" style={{ direction: 'ltr', display: 'inline-flex' }}>
                            {project.value}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex items-center gap-2 text-silver-600 group-hover:text-bronze-400 transition-all duration-300">
                        <span className="text-[12px] font-medium opacity-0 -translate-x-2 rtl:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                          عرض التفاصيل
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transform transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:rotate-180"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="text-center"
        >
          <Link
            href="/portfolio"
            className="group/btn inline-flex items-center gap-3 px-10 sm:px-12 py-4 sm:py-[18px] text-[14px] sm:text-[15px] font-semibold tracking-wide transition-all duration-300 hover:shadow-[var(--shadow-glow)] rounded-[10px]"
            style={{
              background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
              color: 'var(--color-bronze-950)',
            }}
          >
            استعرض جميع أعمالنا
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover/btn:-translate-x-1 rtl:rotate-180"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

        </motion.div>
      </div>
    </section>
  );
}
