'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center"
          role="status"
          aria-label="جارٍ تحميل الصفحة"
        >
          <div className="flex flex-col items-center gap-6 sm:gap-8">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-bronze-300 tracking-tight"
            >
              مُعاد
            </motion.span>
            <motion.div className="w-12 sm:w-16 h-[1px] bg-silver-800 overflow-hidden rounded-full">
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-bright))',
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
