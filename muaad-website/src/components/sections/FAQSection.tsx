'use client';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import { FAQ_ITEMS } from '@/lib/constants';

function AccordionItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLButtonElement>) => {
    const buttons = Array.from(
      e.currentTarget.closest('[data-accordion-group]')?.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]') ?? []
    );
    const currentIndex = buttons.indexOf(e.currentTarget);
    let targetIndex = -1;
    if (e.key === 'ArrowDown') { e.preventDefault(); targetIndex = (currentIndex + 1) % buttons.length; }
    else if (e.key === 'ArrowUp') { e.preventDefault(); targetIndex = (currentIndex - 1 + buttons.length) % buttons.length; }
    if (targetIndex >= 0) buttons[targetIndex]?.focus();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className={`bg-bg-secondary border transition-all duration-300 shadow-[var(--shadow-card)] rounded-xl ${
        isOpen ? 'border-e-bronze-500 border-e-2 border-silver-800/30' : 'border-silver-800/30'
      }`}
      style={{ marginBottom: '20px' }}
    >
      <button
        data-accordion-trigger
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="w-full flex items-center justify-between py-6 px-6 sm:px-8 text-right cursor-pointer group"
        aria-expanded={isOpen}
      >
        <span className="text-[15px] md:text-base font-medium text-silver-100 group-hover:text-bronze-300 transition-colors duration-300 leading-[1.5]">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className={`text-base flex-shrink-0 ms-4 sm:ms-5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'text-bronze-400 bg-bronze-500/10' : 'text-silver-500'
          }`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-6 px-6 sm:px-8 text-silver-400 text-[14px] md:text-[15px] leading-[1.8] font-normal pe-12 sm:pe-14">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" className="bg-bg-primary py-32 md:py-40 lg:py-48">
      <div className="max-w-2xl mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-7 md:mb-10"
        >
          <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light uppercase">
            أسئلة شائعة
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(26px,4vw,44px)] font-bold text-silver-100 text-center leading-[1.3] mb-14 md:mb-20"
        >
          الأسئلة الشائعة
        </motion.h2>

        <div data-accordion-group role="list">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={i} question={item.question} answer={item.answer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
