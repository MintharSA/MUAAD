'use client';
import { motion } from 'framer-motion';
import { WHATSAPP_URL } from '@/lib/constants';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary"
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 40% 50%, rgba(173, 107, 56, 0.08) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 30%, rgba(161, 161, 170, 0.04) 0%, transparent 50%)',
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[12%] end-[8%] w-[200px] md:w-[340px] h-[2px] bg-silver-800/20 rotate-[30deg]"
        />
        <div
          className="absolute bottom-[25%] start-[3%] w-[160px] md:w-[240px] h-[2px] bg-bronze-800/20 rotate-[-15deg]"
        />
        <div
          className="absolute top-[55%] start-[55%] w-[100px] md:w-[180px] h-[2px] bg-silver-800/15 rotate-[60deg] hidden sm:block"
        />
        <div
          className="absolute top-[20%] start-[15%] w-[60px] h-[60px] border-s-2 border-t-2 border-bronze-800/15 hidden md:block"
        />
        <div
          className="absolute bottom-[18%] end-[12%] w-[50px] h-[50px] border-e-2 border-b-2 border-silver-800/15 hidden md:block"
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212, 160, 112, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 160, 112, 0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-[840px] mx-auto px-6 sm:px-8 text-center pt-28 pb-24 md:pt-0 md:pb-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="mb-10 md:mb-14"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <div className="w-10 sm:w-14 h-[1px] bg-bronze-600" />
            <span className="text-bronze-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
              مستقبل السكراب
            </span>
            <div className="w-10 sm:w-14 h-[1px] bg-bronze-600" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(28px,5vw,52px)] font-bold text-silver-100 leading-[1.35] mb-8 md:mb-10"
        >
          في معاد نعيد تدوير
          <br />
          <span
            className="text-bronze-300"
            style={{ textShadow: '0 0 40px rgba(173, 107, 56, 0.25)' }}
          >
            المعادن إلى ذهب
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-[15px] sm:text-[17px] text-silver-400 max-w-[540px] mx-auto leading-[1.8]"
        >
          فرص السكراب والهدم عبر مزادات رسمية
          <br className="hidden md:block" />
          ومنهجية تقييم منضبطة وربط تمويلي عند الحاجة
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mt-14 md:mt-18"
        >
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 rounded-[10px]"
            style={{
              background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
              color: 'var(--color-bronze-950)',
              boxShadow: '0 4px 20px rgba(201, 150, 45, 0.25)',
            }}
            aria-label="انضم إلى مجتمع مُعاد على واتساب"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            انضم إلى مجتمع مُعاد
          </motion.a>

          <motion.a
            href="#about"
            onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
            whileHover={{ y: -1 }}
            className="inline-flex items-center justify-center gap-2 bg-transparent text-silver-300 w-full sm:w-auto px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 border border-silver-700 hover:bg-silver-800/30 hover:border-silver-600 rounded-[10px]"
          >
            اكتشف المزيد
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-12 md:bottom-16 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 hidden sm:block"
      >
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-3 cursor-pointer bg-transparent border-none"
          aria-label="انتقل إلى القسم التالي"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-silver-500 text-[11px] tracking-widest font-light">اكتشف</span>
            <div className="w-[1px] h-6 bg-gradient-to-b from-bronze-600 to-transparent" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
