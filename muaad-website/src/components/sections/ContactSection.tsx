'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { WHATSAPP_URL } from '@/lib/constants';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="bg-bg-secondary py-32 md:py-44 lg:py-52">
      <div className="max-w-2xl mx-auto px-6 lg:px-10 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-7 md:mb-10"
        >
          <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light uppercase">
            تواصل
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(26px,4vw,44px)] font-bold text-silver-100 leading-[1.3] mb-7 md:mb-10"
        >
          انضم إلى مجتمع مُعاد
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-silver-400 text-[15px] sm:text-[17px] font-normal leading-[1.8] mb-14 md:mb-18"
        >
          انضم على واتساب لتصلك الفرص الرسمية فور طرحها
        </motion.p>

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ y: -2 }}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-[var(--shadow-glow)] rounded-[10px]"
          style={{
            background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
            color: 'var(--color-bronze-950)',
          }}
          aria-label="انضم الآن على واتساب"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          انضم الآن على واتساب
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10 text-silver-500 text-[13px] sm:text-sm font-normal mt-16 md:mt-24"
        >
          <a href="mailto:info@minthar.net" className="hover:text-bronze-300 transition-colors duration-300">
            info@minthar.net
          </a>
          <span className="hidden sm:inline text-silver-700">|</span>
          <a href="tel:+966541199888" dir="ltr" className="hover:text-bronze-300 transition-colors duration-300 inline-block">
            +966 541 199 888
          </a>
        </motion.div>
      </div>
    </section>
  );
}
