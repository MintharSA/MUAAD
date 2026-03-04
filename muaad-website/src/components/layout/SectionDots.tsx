'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTION_LABELS = [
  'الرئيسية',
  'استكشف',
  'الشركاء',
  'من نحن',
  'كيف نعمل',
  'أعمالنا',
  'استثمر',
  'الأسئلة',
  'تواصل',
];

export default function SectionDots() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const sections = document.querySelectorAll<HTMLElement>('.snap-section');
      if (!sections.length) return;

      const scrollY = window.scrollY;
      const center = scrollY + window.innerHeight / 2;

      let idx = 0;
      sections.forEach((el, i) => {
        const top = el.offsetTop;
        if (center >= top) idx = i;
      });
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  const navigateTo = useCallback((index: number) => {
    const sections = document.querySelectorAll<HTMLElement>('.snap-section');
    sections[index]?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'PageDown') {
        e.preventDefault();
        navigateTo(Math.min(activeIndex + 1, SECTION_LABELS.length - 1));
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        navigateTo(Math.max(activeIndex - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, navigateTo]);

  return (
    <nav
      className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3"
      aria-label="التنقل بين الأقسام"
    >
      {SECTION_LABELS.map((label, i) => (
        <div key={i} className="relative flex items-center">
          <button
            onClick={() => navigateTo(i)}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative flex items-center justify-center w-5 h-5 cursor-pointer"
            aria-label={`انتقل إلى ${label}`}
            aria-current={activeIndex === i ? 'true' : undefined}
          >
            <motion.div
              animate={{
                width: activeIndex === i ? 10 : 6,
                height: activeIndex === i ? 10 : 6,
                backgroundColor:
                  activeIndex === i
                    ? 'var(--color-accent)'
                    : hoveredIndex === i
                      ? 'var(--color-silver-400)'
                      : 'var(--color-silver-700)',
                boxShadow:
                  activeIndex === i
                    ? '0 0 10px rgba(201, 150, 45, 0.5)'
                    : 'none',
              }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="rounded-full"
            />
          </button>

          <AnimatePresence>
            {hoveredIndex === i && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute left-full ml-3 whitespace-nowrap bg-bg-elevated text-silver-200 text-[12px] px-3 py-1.5 rounded-lg border border-silver-800/30 pointer-events-none"
                style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)' }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  );
}
