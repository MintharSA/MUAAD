'use client';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { PROCESS_STEPS } from '@/lib/constants';

export default function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeStep, setActiveStep] = useState(0);
  const step = PROCESS_STEPS[activeStep];

  return (
    <section
      id="how"
      className="relative min-h-screen bg-bg-primary overflow-hidden flex items-center py-20 md:py-0"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(173, 107, 56, 0.08) 0%, transparent 60%)',
          }}
        />

        <AnimatePresence mode="wait">
          <motion.span
            key={activeStep}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.03, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="absolute start-[3%] top-1/2 -translate-y-1/2 text-[200px] sm:text-[300px] md:text-[380px] lg:text-[480px] font-bold text-silver-700 select-none leading-none hidden sm:block"
            style={{ direction: 'ltr' }}
          >
            {step.number}
          </motion.span>
        </AnimatePresence>

        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(212, 160, 112, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 160, 112, 0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div
        className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 w-full"
        ref={ref}
      >
        <div className="mb-12 md:mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-5"
          >
            <div className="w-8 h-[1px] bg-bronze-700" />
            <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
              العملية
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(30px,5vw,56px)] font-bold text-silver-100 leading-[1.2] mb-4"
          >
            كيف <span className="text-bronze-300">نعمل</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-silver-400 text-[15px] sm:text-[17px] font-normal max-w-[500px] leading-[1.8]"
          >
            من الفرصة إلى الإغلاق — خمس خطوات منضبطة تحمي رأس المال وتعظّم
            العائد
          </motion.p>
        </div>

        {/* Mobile step pills */}
        <div
          className="flex lg:hidden gap-2 mb-8 overflow-x-auto pb-3 -mx-6 px-6"
          style={{ scrollbarWidth: 'none' }}
        >
          {PROCESS_STEPS.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`
                flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold
                transition-all duration-300 whitespace-nowrap border
                ${
                  i === activeStep
                    ? 'bg-bronze-400 text-bronze-950 border-bronze-400'
                    : 'bg-transparent text-silver-500 border-silver-700/40 active:bg-silver-800/40'
                }
              `}
            >
              <span style={{ direction: 'ltr', display: 'inline-block' }}>
                {s.number}
              </span>
              {s.title}
            </button>
          ))}
        </div>

        {/* Desktop split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-6 lg:gap-14 items-start">
          {/* Desktop timeline */}
          <div className="relative hidden lg:block">
            <div className="absolute end-[18px] top-[22px] bottom-[22px] w-[2px] bg-silver-800/40 rounded-full overflow-hidden">
              <motion.div
                className="w-full bg-gradient-to-b from-bronze-400 to-bronze-600 rounded-full origin-top"
                animate={{
                  height: `${(activeStep / Math.max(PROCESS_STEPS.length - 1, 1)) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>

            <div className="flex flex-col gap-1">
              {PROCESS_STEPS.map((s, i) => {
                const isActive = i === activeStep;
                const isPast = i < activeStep;

                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                    onClick={() => setActiveStep(i)}
                    className={`
                      w-full flex items-center gap-5 text-start rounded-xl px-4 py-4
                      transition-all duration-300 group
                      ${isActive ? 'bg-silver-800/30' : 'hover:bg-silver-800/15'}
                    `}
                  >
                    <div
                      className={`
                        flex-shrink-0 w-[36px] h-[36px] rounded-full flex items-center justify-center
                        text-[12px] font-bold relative z-10 transition-all duration-300
                        ${
                          isActive
                            ? 'bg-bronze-400 text-bronze-950 shadow-[0_0_20px_rgba(196,133,80,0.35)]'
                            : isPast
                              ? 'bg-bronze-800 text-bronze-300'
                              : 'bg-silver-800/60 text-silver-500 group-hover:bg-silver-700/50'
                        }
                      `}
                    >
                      {s.number}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4
                        className={`text-[14px] font-semibold transition-colors duration-300 leading-[1.4]
                          ${isActive ? 'text-silver-100' : isPast ? 'text-bronze-300' : 'text-silver-500 group-hover:text-silver-300'}
                        `}
                      >
                        {s.title}
                      </h4>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-silver-500 text-[12px] leading-[1.7] mt-1.5 overflow-hidden"
                          >
                            {s.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Detail card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-bg-elevated to-bg-tertiary border border-silver-800/20 backdrop-blur-sm rounded-2xl p-7 sm:p-8 md:p-10 lg:p-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-lg bg-bronze-900/60 border border-bronze-800/30 flex items-center justify-center text-bronze-400">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <span
                    className="text-silver-500 text-[13px] font-semibold tracking-wider"
                    style={{ direction: 'ltr', display: 'inline-block' }}
                  >
                    الخطوة {step.number} من ٠٥
                  </span>
                </div>

                <h3 className="text-[clamp(22px,3vw,34px)] font-bold text-silver-100 leading-[1.3] mb-3">
                  {step.title}
                </h3>

                <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] mb-8 lg:mb-10 max-w-[550px]">
                  {step.description}
                </p>

                {step.details && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {step.details.map((detail, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.08 + j * 0.07 }}
                        className="flex items-start gap-3 bg-bg-secondary/60 rounded-xl p-4 sm:p-5 border border-silver-800/15 transition-colors duration-300 hover:border-bronze-800/25 hover:bg-bg-secondary/80"
                      >
                        <span
                          className="text-bronze-500 text-[11px] font-bold mt-1 flex-shrink-0 w-5 text-center"
                          style={{ direction: 'ltr', display: 'inline-block' }}
                        >
                          {String(j + 1).padStart(2, '0')}
                        </span>
                        <p className="text-silver-300 text-[13px] md:text-[14px] leading-[1.75] font-normal">
                          {detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="absolute -inset-8 rounded-3xl -z-10 blur-3xl opacity-20"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(173, 107, 56, 0.15) 0%, transparent 70%)',
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
