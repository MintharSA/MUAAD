'use client';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { OPPORTUNITIES, CROWDFUNDING_STATS } from '@/lib/constants';
import type { Opportunity } from '@/types';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

/* ═══════════════════════════════════════
   Animated Number Counter
   ═══════════════════════════════════════ */
function AnimatedNumber({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;
    const duration = 2000;
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target]);

  if (isInView && !hasAnimated.current) startAnimation();

  return (
    <span ref={ref} style={{ direction: 'ltr', display: 'inline-block' }}>
      {prefix}{count}{suffix}
    </span>
  );
}

/* ═══════════════════════════════════════
   Status Badge
   ═══════════════════════════════════════ */
function StatusBadge({ status }: { status: Opportunity['status'] }) {
  const config = {
    open: { label: 'متاح للاستثمار', bg: 'bg-green-900/20', text: 'text-green-400', border: 'border-green-700/30', dot: 'bg-green-400' },
    funded: { label: 'اكتمل التمويل', bg: 'bg-bronze-900/20', text: 'text-accent-soft', border: 'border-bronze-700/30', dot: 'bg-accent-soft' },
    closed: { label: 'مغلق', bg: 'bg-bronze-800/30', text: 'text-silver-400', border: 'border-silver-800/30', dot: 'bg-silver-400' },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-medium tracking-wide border rounded-full ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${status === 'open' ? 'animate-pulse' : ''}`} />
      {c.label}
    </span>
  );
}

/* ═══════════════════════════════════════
   Type Badge
   ═══════════════════════════════════════ */
function TypeBadge({ type }: { type: Opportunity['type'] }) {
  return (
    <span className="inline-flex px-3.5 py-1.5 text-[11px] font-medium tracking-wide bg-bronze-800/20 text-silver-400 border border-silver-800/30 rounded-full">
      {type}
    </span>
  );
}

/* ═══════════════════════════════════════
   Progress Bar
   ═══════════════════════════════════════ */
function ProgressBar({ percentage }: { percentage: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <div className="w-full" ref={ref}>
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-silver-400 text-[12px]">نسبة التمويل</span>
        <span className="text-silver-100 text-[13px] font-semibold" style={{ direction: 'ltr', display: 'inline-block' }}>
          {percentage}٪
        </span>
      </div>
      <div className="w-full h-2.5 bg-bronze-800/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : {}}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          className="h-full rounded-full relative"
          style={{
            background: percentage >= 100
              ? 'linear-gradient(90deg, var(--color-accent), var(--color-accent-bright))'
              : 'linear-gradient(90deg, var(--color-bronze-500), var(--color-accent))',
          }}
        >
          {percentage < 100 && (
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                  animation: 'shimmer 2s infinite',
                }}
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Opportunity Card (Enhanced)
   ═══════════════════════════════════════ */
function OpportunityCard({ opportunity, index }: { opportunity: Opportunity; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/invest/${opportunity.id}`} className="block group">
        <div className="relative bg-bg-secondary/50 border border-silver-800/20 p-8 sm:p-10 transition-all duration-500 hover:border-silver-700/50 hover:-translate-y-2 rounded-2xl overflow-hidden">
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at top right, rgba(201, 150, 45, 0.04) 0%, transparent 60%)',
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <StatusBadge status={opportunity.status} />
              <TypeBadge type={opportunity.type} />
            </div>

            <h3 className="text-xl md:text-[23px] font-bold text-silver-100 leading-[1.4] mb-3 group-hover:text-accent transition-colors duration-300">
              {opportunity.title}
            </h3>

            <div className="flex items-center gap-2.5 mb-6">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-silver-400 text-[13px]">{opportunity.location}</span>
            </div>

            <p className="text-silver-400 text-[14px] leading-[1.85] font-normal mb-8 line-clamp-2">
              {opportunity.description}
            </p>

            <ProgressBar percentage={opportunity.fundedPercentage} />

            <div className="grid grid-cols-2 gap-5 mt-8 pt-8 border-t border-silver-800/15">
              <div>
                <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">المبلغ المستهدف</span>
                <span className="text-silver-100 text-[15px] font-semibold">{opportunity.targetAmount}</span>
              </div>
              <div>
                <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">العائد المتوقع</span>
                <span className="text-silver-100 text-[15px] font-semibold" style={{ direction: 'ltr', display: 'inline-block' }}>
                  {opportunity.expectedReturn}
                </span>
              </div>
              <div>
                <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">المدة</span>
                <span className="text-silver-100 text-[14px] font-medium">{opportunity.duration}</span>
              </div>
              <div>
                <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">تاريخ الطرح</span>
                <span className="text-silver-100 text-[14px] font-medium" style={{ direction: 'ltr', display: 'inline-block' }}>
                  {opportunity.postedDate}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-silver-800/15">
              <span className="text-silver-400 text-[13px] flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                {opportunity.files.length} ملفات متاحة
              </span>
              <motion.span
                animate={isHovered ? { x: -6 } : { x: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 text-accent text-[13px] font-medium"
              >
                استعرض التفاصيل
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   Floating Geometric Elements
   ═══════════════════════════════════════ */
function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [45, 50, 45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[12%] end-[8%] w-32 md:w-48 h-32 md:h-48 border border-silver-800/15 rotate-45 rounded-2xl"
      />
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [12, 8, 12] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[18%] start-[5%] w-24 md:w-36 h-24 md:h-36 border border-silver-800/10 rotate-12 rounded-2xl"
      />
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [-30, -25, -30] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[45%] start-[55%] w-20 md:w-28 h-20 md:h-28 border border-accent/8 -rotate-30 rounded-2xl hidden sm:block"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-[25%] start-[15%] w-2 h-2 bg-accent/20 rounded-full"
      />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-[60%] end-[20%] w-1.5 h-1.5 bg-bronze-500/20 rounded-full"
      />
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute bottom-[30%] end-[35%] w-2.5 h-2.5 bg-accent/15 rounded-full hidden md:block"
      />
    </div>
  );
}

/* ═══════════════════════════════════════
   Benefit Card
   ═══════════════════════════════════════ */
function BenefitCard({ icon, title, description, index }: { icon: React.ReactNode; title: string; description: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-bg-secondary/40 border border-silver-800/15 p-8 rounded-2xl transition-all duration-500 hover:border-silver-700/40 hover:-translate-y-1"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(201, 150, 45, 0.03) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10">
        <div className="w-12 h-12 bg-bronze-800/50 border border-silver-800/25 rounded-xl flex items-center justify-center mb-6 group-hover:border-accent/30 group-hover:bg-bronze-800/70 transition-all duration-500">
          {icon}
        </div>
        <h3 className="text-[17px] font-bold text-silver-100 mb-3 leading-[1.5]">{title}</h3>
        <p className="text-silver-400 text-[14px] leading-[1.85] font-normal">{description}</p>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   Process Step Card
   ═══════════════════════════════════════ */
function ProcessStep({ number, title, description, index, isLast }: { number: string; title: string; description: string; index: number; isLast: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex gap-6 group"
    >
      <div className="flex flex-col items-center shrink-0">
        <div className="w-12 h-12 bg-bg-secondary/60 border border-silver-800/30 rounded-xl flex items-center justify-center group-hover:border-accent/40 group-hover:bg-bg-secondary/80 transition-all duration-500">
          <span className="text-accent text-[14px] font-bold font-[var(--font-mono)]" style={{ direction: 'ltr' }}>
            {number}
          </span>
        </div>
        {!isLast && (
          <div className="w-[1px] flex-1 min-h-[40px] bg-gradient-to-b from-silver-800/30 to-transparent mt-3" />
        )}
      </div>
      <div className="pb-10">
        <h4 className="text-[16px] font-bold text-silver-100 mb-2 leading-[1.5]">{title}</h4>
        <p className="text-silver-400 text-[14px] leading-[1.85] font-normal">{description}</p>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   FAQ Accordion Item
   ═══════════════════════════════════════ */
function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border-b border-silver-800/15 last:border-b-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-start cursor-pointer group"
      >
        <span className="text-[15px] sm:text-[16px] font-semibold text-silver-100 leading-[1.6] group-hover:text-accent transition-colors duration-300 pe-6">
          {question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-silver-600">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="text-silver-400 text-[14px] leading-[1.9] font-normal pb-6 pe-10">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   INVEST PAGE DATA
   ═══════════════════════════════════════ */
const BENEFITS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'حماية كاملة لرأس المال',
    description: 'إذا لم يكتمل التمويل، تُعاد أموالك كاملة — مُعاد تتحمّل خسارة الضمان وحدها',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M2 10h20" />
      </svg>
    ),
    title: 'عوائد مجزية',
    description: 'عوائد تتراوح بين ١٨٪ و ٢٨٪ على صفقات مدروسة ومقيّمة ميدانياً بدقة',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: 'شفافية كاملة',
    description: 'تقارير تقييم ميداني وملفات جدوى ووثائق كاملة متاحة قبل أي قرار استثماري',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'صفقات قصيرة المدة',
    description: 'مدة الاستثمار من ٣ إلى ٨ أشهر فقط — رأس مالك لا يبقى معلّقاً طويلاً',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: 'مزادات رسمية',
    description: 'الصفقات عبر منصة اعتماد الحكومية المعتمدة — لا صفقات عشوائية',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'فريق متخصص',
    description: 'خبرة ميدانية في تقييم المعادن والسكراب مع سجل حافل بأكثر من ٤٤ مشروعاً',
  },
];

const INVEST_PROCESS = [
  { number: '٠١', title: 'استعرض الفرص المتاحة', description: 'تصفّح الفرص الاستثمارية المطروحة واطّلع على تفاصيل كل صفقة والملفات المرفقة' },
  { number: '٠٢', title: 'ادرس التقارير والملفات', description: 'راجع تقرير التقييم الميداني ودراسة الجدوى والصور — كل ما تحتاجه لاتخاذ قرارك' },
  { number: '٠٣', title: 'استثمر عبر المنصة المعتمدة', description: 'استثمر بالمبلغ الذي يناسبك عبر منصة التمويل الجماعي المرخّصة والمعتمدة' },
  { number: '٠٤', title: 'تابع تقدّم الصفقة', description: 'تلقّى تحديثات دورية عن سير العمل من الشراء وحتى البيع والإغلاق' },
  { number: '٠٥', title: 'احصل على عائدك', description: 'بعد إتمام الصفقة وبيع المواد، تُوزّع العوائد على الممولين وتُوثّق بالكامل' },
];

const INVESTOR_FAQ = [
  { question: 'ما هو الحد الأدنى للاستثمار؟', answer: 'يختلف الحد الأدنى حسب كل فرصة، ويُحدد عبر منصة التمويل الجماعي المعتمدة. عادةً يبدأ من مبالغ ميسّرة لإتاحة المشاركة لأكبر عدد من المستثمرين.' },
  { question: 'كيف تُحمى أموالي إذا لم تكتمل الصفقة؟', answer: 'إذا لم يُجمع ٥٠٪ من المبلغ المستهدف، تُعاد أموال جميع الممولين كاملة. مُعاد تتحمل وحدها خسارة مبلغ الضمان المدفوع للمنصة.' },
  { question: 'هل الاستثمار عبر منصة مرخّصة؟', answer: 'نعم، جميع عمليات التمويل تتم عبر منصة تمويل جماعي مرخّصة ومعتمدة من الجهات التنظيمية في المملكة العربية السعودية.' },
  { question: 'كم يستغرق حتى أحصل على عائدي؟', answer: 'تتراوح مدة الصفقات بين ٣ إلى ٨ أشهر. بمجرد إتمام البيع وإغلاق الصفقة، تُوزّع العوائد خلال أيام عمل قليلة.' },
  { question: 'هل أستطيع متابعة تقدّم الصفقة؟', answer: 'نعم، نوفّر تحديثات دورية لجميع الممولين تشمل مراحل العمل والتقدّم المالي والتشغيلي للصفقة.' },
  { question: 'ما هي نسبة العائد المتوقعة؟', answer: 'تتراوح العوائد المتوقعة بين ١٨٪ و ٢٨٪ حسب طبيعة الصفقة ونوع المواد. هذه تقديرات مبنية على التقييم الميداني وأسعار السوق الفعلية.' },
];

/* ═══════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════ */
export default function InvestPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const benefitsRef = useRef(null);
  const benefitsInView = useInView(benefitsRef, { once: true, margin: '-80px' });
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: '-80px' });
  const safetyRef = useRef(null);
  const safetyInView = useInView(safetyRef, { once: true, margin: '-60px' });
  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: '-60px' });

  const [filter, setFilter] = useState<'all' | 'open' | 'funded'>('all');
  const [activeSection, setActiveSection] = useState('');

  const filtered = filter === 'all'
    ? OPPORTUNITIES
    : OPPORTUNITIES.filter((o) => o.status === filter);

  const openCount = OPPORTUNITIES.filter(o => o.status === 'open').length;
  const fundedCount = OPPORTUNITIES.filter(o => o.status === 'funded').length;

  return (
    <>
      <Navbar />

      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <main id="main">
        {/* ─── HERO SECTION ─── */}
        <section
          ref={heroRef}
          className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-bg-primary pt-28 pb-20 md:pt-36 md:pb-28"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center top, rgba(201, 150, 45, 0.08) 0%, transparent 55%), radial-gradient(ellipse at bottom left, rgba(173, 107, 56, 0.06) 0%, transparent 50%)',
            }}
          />

          <FloatingElements />

          <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-bg-secondary/40 border border-silver-800/20 px-5 py-2.5 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-silver-400 text-[12px] sm:text-[13px] tracking-wide font-medium">
                {openCount} فرص متاحة الآن
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[clamp(32px,6vw,56px)] font-bold text-silver-100 leading-[1.25] mb-7"
            >
              استثمر في صفقات
              <br />
              <span className="text-accent relative">
                مدروسة ومضمونة
                <motion.div
                  initial={{ width: 0 }}
                  animate={heroInView ? { width: '100%' } : {}}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  className="absolute bottom-0 start-0 h-[2px] bg-accent/30 rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-silver-400 text-[16px] sm:text-[18px] font-normal max-w-[620px] mx-auto leading-[1.85] mb-12"
            >
              فرص استثمارية في قطاع السكراب والهدم — بعوائد مجزية وحماية كاملة
              لرأس المال عبر منصات تمويل جماعي معتمدة
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
            >
              <motion.a
                href="#opportunities"
                onClick={(e) => { e.preventDefault(); document.getElementById('opportunities')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ y: -2 }}
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 text-[14px] font-semibold tracking-wide transition-all duration-300 cursor-pointer rounded-[12px]"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                  color: 'var(--color-bronze-950)',
                  boxShadow: '0 4px 20px rgba(201, 150, 45, 0.3)',
                }}
              >
                استعرض الفرص المتاحة
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </motion.a>

              <motion.a
                href="#how-it-works"
                onClick={(e) => { e.preventDefault(); document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ y: -1 }}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-[14px] font-medium text-silver-300 border border-silver-800/40 hover:border-silver-700/60 transition-all duration-300 cursor-pointer rounded-[12px]"
              >
                كيف يعمل الاستثمار؟
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-16 flex items-center justify-center gap-8 sm:gap-12"
            >
              {[
                { label: 'عائد متوقع يصل', value: '٢٨٪' },
                { label: 'مدة الصفقة', value: '٣-٨ أشهر' },
                { label: 'حماية رأس المال', value: '١٠٠٪' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-accent text-[20px] sm:text-[24px] font-bold mb-1 font-[var(--font-mono)]" style={{ direction: 'ltr', display: 'inline-block' }}>
                    {item.value}
                  </div>
                  <p className="text-silver-600 text-[11px] sm:text-[12px]">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute bottom-8 md:bottom-12 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 hidden sm:block"
          >
            <button
              onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex flex-col items-center gap-3 cursor-pointer bg-transparent border-none"
              aria-label="انتقل للأسفل"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-silver-600 text-[10px] tracking-widest font-light">اكتشف المزيد</span>
                <div className="w-[1px] h-7 bg-gradient-to-b from-silver-700 to-transparent" />
              </motion.div>
            </button>
          </motion.div>
        </section>

        {/* ─── STATS SECTION ─── */}
        <section id="stats" className="bg-bg-primary py-16 md:py-20 border-t border-b border-silver-800/20">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {CROWDFUNDING_STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center relative group"
                >
                  <div className="text-[34px] sm:text-[38px] md:text-[44px] font-bold text-silver-100 mb-2.5 tracking-tight font-[var(--font-mono)] group-hover:text-accent transition-colors duration-500">
                    <AnimatedNumber target={stat.target ?? 0} suffix={stat.suffix} />
                  </div>
                  <p className="text-silver-400 text-[12px] sm:text-[13px] font-normal leading-[1.7] max-w-[180px] mx-auto">
                    {stat.label}
                  </p>
                  {i < CROWDFUNDING_STATS.length - 1 && (
                    <div className="hidden lg:block absolute start-0 top-[15%] bottom-[15%] w-[1px] bg-silver-800/30" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── WHY INVEST SECTION ─── */}
        <section ref={benefitsRef} className="bg-bg-primary py-24 md:py-32">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={benefitsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-16 md:mb-20"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
                <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
                  المزايا
                </span>
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
              </div>
              <h2 className="text-[clamp(24px,4vw,38px)] font-bold text-silver-100 leading-[1.3] mb-5">
                لماذا تستثمر مع{' '}
                <span className="text-accent">مُعاد</span>؟
              </h2>
              <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] font-normal max-w-[520px] mx-auto">
                نوفّر لك بيئة استثمارية آمنة وشفافة مع عوائد مجزية في قطاع متنامي
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {BENEFITS.map((benefit, i) => (
                <BenefitCard key={i} {...benefit} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── HOW IT WORKS SECTION ─── */}
        <section id="how-it-works" ref={processRef} className="bg-bg-secondary/20 border-t border-silver-800/20 py-24 md:py-32">
          <div className="max-w-[900px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={processInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-16 md:mb-20"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
                <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
                  الخطوات
                </span>
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
              </div>
              <h2 className="text-[clamp(24px,4vw,38px)] font-bold text-silver-100 leading-[1.3] mb-5">
                كيف تستثمر مع مُعاد؟
              </h2>
              <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] font-normal max-w-[480px] mx-auto">
                خمس خطوات بسيطة من التصفّح وحتى استلام عائدك
              </p>
            </motion.div>

            <div className="max-w-[600px] mx-auto">
              {INVEST_PROCESS.map((step, i) => (
                <ProcessStep
                  key={i}
                  {...step}
                  index={i}
                  isLast={i === INVEST_PROCESS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── OPPORTUNITIES SECTION ─── */}
        <section id="opportunities" className="bg-bg-primary py-24 md:py-32">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-14 md:mb-18">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-[1px] bg-silver-800" />
                  <span className="text-silver-400 text-[11px] tracking-[4px] font-light">
                    الفرص
                  </span>
                </div>
                <h2 className="text-[clamp(24px,4vw,34px)] font-bold text-silver-100 mb-2">
                  الفرص الاستثمارية
                </h2>
                <p className="text-silver-400 text-[14px]">
                  {openCount} فرص متاحة · {fundedCount} اكتمل تمويلها
                </p>
              </div>

              <div className="inline-flex bg-bg-secondary/50 border border-silver-800/20 p-1.5 rounded-xl">
                {([
                  { key: 'all' as const, label: 'الكل', count: OPPORTUNITIES.length },
                  { key: 'open' as const, label: 'متاح', count: openCount },
                  { key: 'funded' as const, label: 'مكتمل', count: fundedCount },
                ]).map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`px-5 sm:px-7 py-2.5 text-[13px] transition-all duration-300 cursor-pointer rounded-[10px] flex items-center gap-2 ${
                      filter === f.key
                        ? 'text-silver-50 shadow-sm font-semibold'
                        : 'text-silver-400 hover:text-silver-300'
                    }`}
                  >
                    {f.label}
                    <span className={`text-[11px] ${filter === f.key ? 'text-silver-50/70' : 'text-silver-600'}`}>
                      {f.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={filter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-7 md:gap-8"
                >
                  {filtered.map((opp, i) => (
                    <OpportunityCard key={opp.id} opportunity={opp} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-24"
                >
                  <div className="w-16 h-16 bg-bg-secondary/40 border border-silver-800/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600">
                      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                    </svg>
                  </div>
                  <p className="text-silver-400 text-lg mb-2">لا توجد فرص حالياً بهذا التصنيف</p>
                  <p className="text-silver-600 text-[13px]">جرّب تصنيفاً مختلفاً أو تابعنا للفرص القادمة</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ─── SAFETY SECTION ─── */}
        <section ref={safetyRef} className="bg-bg-secondary/20 border-t border-silver-800/20 py-24 md:py-32">
          <div className="max-w-[900px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={safetyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-14 md:mb-18"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
                <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
                  الأمان
                </span>
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
              </div>
              <h2 className="text-[clamp(24px,4vw,38px)] font-bold text-silver-100 leading-[1.3] mb-5">
                أموالك{' '}
                <span className="text-accent">محمية</span>
              </h2>
              <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] font-normal max-w-[500px] mx-auto">
                مُعاد تتحمّل المخاطرة أولاً — أموال الممولين لا تُمس في حال عدم اكتمال التمويل
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6 }}
                className="relative bg-bg-primary/80 border border-green-800/20 p-9 rounded-2xl overflow-hidden group hover:border-green-700/30 transition-all duration-500"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at top, rgba(34, 197, 94, 0.03) 0%, transparent 60%)' }}
                />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-green-900/20 border border-green-700/25 rounded-xl flex items-center justify-center mb-6">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-400">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-silver-100 mb-2">اكتمال التمويل</h3>
                  <p className="text-green-400/60 text-[12px] font-medium mb-6 tracking-wide">بلوغ ٥٠٪ أو أكثر من المبلغ المستهدف</p>
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-green-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">مُعاد تسدد المتبقي من رأسمالها وتُكمل الصفقة</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-green-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">المستثمر يحصل على عائده المستهدف كاملاً</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-green-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">توثيق شامل لكل مراحل الصفقة</span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative bg-bg-primary/80 border border-silver-800/20 p-9 rounded-2xl overflow-hidden group hover:border-silver-700/30 transition-all duration-500"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at top, rgba(173, 107, 56, 0.04) 0%, transparent 60%)' }}
                />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-bronze-800/30 border border-silver-800/25 rounded-xl flex items-center justify-center mb-6">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-bronze-400">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-silver-100 mb-2">عدم اكتمال التمويل</h3>
                  <p className="text-silver-600 text-[12px] font-medium mb-6 tracking-wide">أقل من ٥٠٪ من المبلغ المستهدف</p>
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-bronze-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">جميع الممولين يسترجعون أموالهم كاملة</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-bronze-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">مُعاد تتحمل وحدها خسارة مبلغ الضمان</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-bronze-400 mt-0.5 text-sm shrink-0">&#10003;</span>
                      <span className="text-silver-400 text-[14px] leading-[1.8]">لا رسوم أو خصومات على المبلغ المسترد</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-silver-600 text-[12px] mt-8 text-center"
            >
              تخضع جميع العمليات للشروط التنظيمية المعتمدة من الجهات الرقابية في المملكة العربية السعودية
            </motion.p>
          </div>
        </section>

        {/* ─── FAQ SECTION ─── */}
        <section className="bg-bg-primary py-24 md:py-32">
          <div className="max-w-[750px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
              className="text-center mb-14 md:mb-18"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
                <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
                  أسئلة شائعة
                </span>
                <div className="w-10 sm:w-14 h-[1px] bg-silver-800" />
              </div>
              <h2 className="text-[clamp(24px,4vw,38px)] font-bold text-silver-100 leading-[1.3] mb-5">
                أسئلة المستثمرين
              </h2>
              <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] font-normal max-w-[450px] mx-auto">
                إجابات على أكثر الأسئلة التي يطرحها المستثمرون
              </p>
            </motion.div>

            <div className="bg-bg-secondary/30 border border-silver-800/15 rounded-2xl p-6 sm:p-8 md:p-10">
              {INVESTOR_FAQ.map((item, i) => (
                <FAQItem key={i} question={item.question} answer={item.answer} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA SECTION ─── */}
        <section ref={ctaRef} className="relative bg-bg-primary border-t border-silver-800/20 py-28 md:py-36 overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(201, 150, 45, 0.06) 0%, transparent 60%)',
            }}
          />

          <div className="relative z-10 max-w-[700px] mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-3 bg-bg-secondary/40 border border-silver-800/20 px-5 py-2.5 rounded-full mb-8">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent shrink-0">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span className="text-silver-400 text-[12px] sm:text-[13px] tracking-wide font-medium">
                  ابدأ رحلتك الاستثمارية
                </span>
              </div>

              <h2 className="text-[clamp(26px,5vw,44px)] font-bold text-silver-100 leading-[1.3] mb-6">
                جاهز تستثمر
                <br />
                <span className="text-accent">مع مُعاد</span>؟
              </h2>

              <p className="text-silver-400 text-[15px] sm:text-[17px] leading-[1.85] font-normal max-w-[500px] mx-auto mb-12">
                استعرض الفرص المتاحة الآن واستثمر في صفقات مدروسة بعوائد مجزية
                وحماية كاملة لرأس مالك
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="#opportunities"
                  onClick={(e) => { e.preventDefault(); document.getElementById('opportunities')?.scrollIntoView({ behavior: 'smooth' }); }}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-9 py-4.5 text-[15px] font-semibold tracking-wide transition-all duration-300 cursor-pointer rounded-[12px]"
                  style={{
                    background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                    color: 'var(--color-bronze-950)',
                    boxShadow: '0 4px 24px rgba(201, 150, 45, 0.3)',
                  }}
                >
                  استعرض الفرص
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.a>

                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-[14px] font-medium text-silver-300 border border-silver-800/40 hover:border-silver-700/60 transition-all duration-300 hover:-translate-y-0.5 rounded-[12px]"
                >
                  تواصل معنا
                </Link>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={ctaInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-12 flex items-center justify-center gap-6"
              >
                <div className="flex items-center gap-2 text-silver-600 text-[12px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  استثمار آمن
                </div>
                <div className="w-[1px] h-3 bg-silver-800/40" />
                <div className="flex items-center gap-2 text-silver-600 text-[12px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  منصة معتمدة
                </div>
                <div className="w-[1px] h-3 bg-silver-800/40" />
                <div className="flex items-center gap-2 text-silver-600 text-[12px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M2 10h20" />
                  </svg>
                  عوائد مجزية
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
