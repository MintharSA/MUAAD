'use client';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { PROJECTS, PORTFOLIO_STATS, WHATSAPP_URL } from '@/lib/constants';
import type { Project } from '@/types';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

/* ═══════════════════════════════════════
   Animated Counter
   ═══════════════════════════════════════ */
function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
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
      {count}{suffix}
    </span>
  );
}

/* ═══════════════════════════════════════
   Type Icon
   ═══════════════════════════════════════ */
function TypeIcon({ type, size = 20 }: { type: Project['type']; size?: number }) {
  if (type === 'سكراب') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  );
  if (type === 'هدم') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" /><path d="M12 6V2" /><path d="M6 6V4" /><path d="M18 6V4" /><path d="M2 10h20" />
    </svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><path d="M8 5l4-3 4 3" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   Type Badge with Icon
   ═══════════════════════════════════════ */
function TypeBadge({ type }: { type: Project['type'] }) {
  const config = {
    'سكراب': { bg: 'bg-bronze-900/20', text: 'text-accent-soft', border: 'border-bronze-700/30', glow: 'rgba(201, 150, 45, 0.08)' },
    'هدم': { bg: 'bg-bronze-800/30', text: 'text-silver-400', border: 'border-silver-800/30', glow: 'rgba(173, 107, 56, 0.08)' },
    'حفر': { bg: 'bg-green-900/20', text: 'text-green-400', border: 'border-green-700/30', glow: 'rgba(74, 222, 128, 0.08)' },
  };
  const c = config[type];
  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-medium tracking-wide border rounded-full ${c.bg} ${c.text} ${c.border}`}>
      <TypeIcon type={type} size={12} />
      {type}
    </span>
  );
}

/* ═══════════════════════════════════════
   Interactive Project Card
   ═══════════════════════════════════════ */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const typeAccent = {
    'سكراب': { color: 'var(--color-accent)', light: 'rgba(201, 150, 45, 0.15)' },
    'هدم': { color: 'var(--color-bronze-300)', light: 'rgba(173, 107, 56, 0.15)' },
    'حفر': { color: '#4ade80', light: 'rgba(74, 222, 128, 0.12)' },
  }[project.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      layout
    >
      <motion.div
        className="relative bg-bg-secondary/60 border border-silver-800/20 overflow-hidden transition-colors duration-500 rounded-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          borderColor: isHovered ? 'rgba(201, 150, 45, 0.2)' : undefined,
        }}
      >
        {/* Accent top bar */}
        <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, transparent, ${typeAccent.color}, transparent)`, opacity: isHovered ? 1 : 0.4, transition: 'opacity 0.4s' }} />

        <div className="p-7 sm:p-9">
          {/* Header row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <TypeBadge type={project.type} />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium tracking-wide bg-green-900/20 text-green-400 border border-green-700/30 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              مكتمل
            </span>
            <span className="text-silver-600 text-[11px] tracking-wide font-[var(--font-mono)] mr-auto" style={{ direction: 'ltr', display: 'inline-block' }}>
              {project.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-[22px] font-bold text-silver-100 leading-[1.4] mb-3 transition-colors duration-300" style={{ color: isHovered ? 'var(--color-accent)' : undefined }}>
            {project.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-2 mb-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-silver-400 text-[13px]">{project.location}</span>
          </div>

          {/* Description */}
          <p className={`text-silver-400 text-[14px] leading-[1.8] font-normal mb-7 transition-all duration-300 ${!expanded ? 'line-clamp-2' : ''}`}>
            {project.description}
          </p>

          {/* Highlights - expandable */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div className="bg-bg-primary/60 border border-silver-800/15 rounded-lg p-5 mb-7 space-y-3">
                  <span className="text-silver-400 text-[11px] tracking-[2px] font-medium block mb-3">أبرز الإنجازات</span>
                  {project.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className="flex gap-3 items-start"
                    >
                      <span className="mt-1 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span className="text-silver-300 text-[13px] leading-[1.7]">{h}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-silver-800/20">
            <div className="text-center sm:text-start">
              <span className="text-silver-600 text-[10px] sm:text-[11px] tracking-wide block mb-1.5">قيمة المشروع</span>
              <span className="text-silver-100 text-[14px] sm:text-[15px] font-semibold">{project.value}</span>
            </div>
            {project.weight ? (
              <div className="text-center sm:text-start">
                <span className="text-silver-600 text-[10px] sm:text-[11px] tracking-wide block mb-1.5">الوزن</span>
                <span className="text-silver-100 text-[14px] sm:text-[15px] font-semibold">{project.weight}</span>
              </div>
            ) : (
              <div className="text-center sm:text-start">
                <span className="text-silver-600 text-[10px] sm:text-[11px] tracking-wide block mb-1.5">النوع</span>
                <span className="text-silver-100 text-[14px] sm:text-[15px] font-semibold">{project.type}</span>
              </div>
            )}
            <div className="text-center sm:text-start">
              <span className="text-silver-600 text-[10px] sm:text-[11px] tracking-wide block mb-1.5">المدة</span>
              <span className="text-silver-100 text-[14px] sm:text-[15px] font-medium">{project.duration}</span>
            </div>
          </div>

          {/* Expand button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 mt-6 pt-5 border-t border-silver-800/20 text-accent text-[13px] font-medium transition-all duration-300 cursor-pointer w-full group/btn"
          >
            <span className="group-hover/btn:gap-3 flex items-center gap-2 transition-all duration-300">
              {expanded ? 'إخفاء التفاصيل' : 'عرض الإنجازات'}
              <motion.svg
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   Featured Project (Spotlight)
   ═══════════════════════════════════════ */
function FeaturedProject({ project }: { project: Project }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative rounded-2xl overflow-hidden"
    >
      <div
        className="relative border border-silver-800/25 rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(26, 14, 5, 0.9) 0%, rgba(42, 26, 10, 0.7) 50%, rgba(26, 14, 5, 0.9) 100%)',
        }}
      >
        {/* Glow effect */}
        <div className="absolute top-0 start-1/2 w-[400px] h-[200px] -translate-x-1/2 pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(201, 150, 45, 0.08), transparent 70%)' }} />

        <div className="relative z-10 p-8 sm:p-12 md:p-16">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-accent text-[11px] font-semibold tracking-wide">المشروع الأبرز</span>
            </div>
            <TypeBadge type={project.type} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
            {/* Right: Info */}
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-silver-100 leading-[1.35] mb-4">
                {project.title}
              </h3>

              <div className="flex items-center gap-2 mb-6">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-silver-400 text-[14px]">{project.location}</span>
              </div>

              <p className="text-silver-400 text-[15px] leading-[1.9] font-normal mb-8 max-w-[500px]">
                {project.description}
              </p>

              <div className="space-y-3">
                {project.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="mt-0.5 shrink-0">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="text-silver-300 text-[14px] leading-[1.7]">{h}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Left: Stats */}
            <div className="flex flex-col gap-5">
              {[
                { label: 'قيمة المشروع', value: project.value, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v12M8 10h8M8 14h8" /></svg> },
                ...(project.weight ? [{ label: 'الوزن المستخلص', value: project.weight, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v18M3 12h18" /><path d="M8 8l8 8M16 8l-8 8" /></svg> }] : []),
                { label: 'مدة التنفيذ', value: project.duration, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg> },
                { label: 'السنة', value: project.year, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg> },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="bg-bg-primary/50 border border-silver-800/15 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:border-silver-800/30"
                >
                  <div className="w-10 h-10 bg-bronze-800/40 rounded-lg flex items-center justify-center text-silver-400 shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <span className="text-silver-600 text-[11px] tracking-wide block mb-0.5">{stat.label}</span>
                    <span className="text-silver-100 text-[16px] font-semibold">{stat.value}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   Cities Marquee
   ═══════════════════════════════════════ */
function CitiesMarquee() {
  const cities = [
    'الدمام', 'الرياض', 'جدة', 'الجبيل', 'الخبر', 'ينبع',
    'المدينة المنورة', 'أبها', 'بريدة', 'تبوك', 'الطائف', 'مكة المكرمة',
  ];
  const doubled = [...cities, ...cities];

  return (
    <div className="overflow-hidden py-8" dir="ltr">
      <div className="flex gap-6 animate-marquee" style={{ width: 'max-content' }}>
        {doubled.map((city, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-2.5 bg-bg-secondary/40 border border-silver-800/15 rounded-full whitespace-nowrap shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-silver-400 text-[13px] font-normal">{city}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Year Pill Navigator
   ═══════════════════════════════════════ */
function YearNavigator({ years, activeYear, onSelect }: { years: string[]; activeYear: string; onSelect: (y: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      {years.map((year) => (
        <button
          key={year}
          onClick={() => onSelect(year)}
          className={`px-4 py-2 text-[12px] font-[var(--font-mono)] transition-all duration-300 cursor-pointer rounded-lg ${
            activeYear === year
              ? 'bg-accent/15 text-accent border border-accent/25 font-semibold'
              : 'text-silver-600 hover:text-silver-400 border border-transparent hover:border-silver-800/30'
          }`}
          style={{ direction: 'ltr' }}
        >
          {year}
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════
   Main Page
   ═══════════════════════════════════════ */
type FilterType = 'all' | 'سكراب' | 'هدم' | 'حفر';

export default function PortfolioPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' });
  const featuredRef = useRef(null);
  const featuredInView = useInView(featuredRef, { once: true, margin: '-40px' });
  const summaryRef = useRef(null);
  const summaryInView = useInView(summaryRef, { once: true, margin: '-60px' });

  const [filter, setFilter] = useState<FilterType>('all');
  const [activeYear, setActiveYear] = useState<string>('all');

  const allYears = [...new Set(PROJECTS.map((p) => p.year))].sort().reverse();
  const years = ['all', ...allYears];

  const filtered = PROJECTS.filter((p) => {
    const typeMatch = filter === 'all' || p.type === filter;
    const yearMatch = activeYear === 'all' || p.year === activeYear;
    return typeMatch && yearMatch;
  });

  const featuredProject = PROJECTS.find((p) => p.id === 'proj-006')!;
  const regularProjects = filtered.filter((p) => p.id !== featuredProject.id);

  const typeFilters: { key: FilterType; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'جميع المشاريع', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg> },
    { key: 'سكراب', label: 'سكراب', icon: <TypeIcon type="سكراب" size={14} /> },
    { key: 'هدم', label: 'هدم', icon: <TypeIcon type="هدم" size={14} /> },
    { key: 'حفر', label: 'حفر', icon: <TypeIcon type="حفر" size={14} /> },
  ];

  const projectsByType = {
    'سكراب': PROJECTS.filter((p) => p.type === 'سكراب').length,
    'هدم': PROJECTS.filter((p) => p.type === 'هدم').length,
    'حفر': PROJECTS.filter((p) => p.type === 'حفر').length,
  };

  return (
    <>
      <Navbar />

      <main id="main">
        {/* ─── Hero ─── */}
        <section
          ref={heroRef}
          className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-bg-primary pt-28 pb-20 md:pt-36 md:pb-28"
        >
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center top, rgba(201, 150, 45, 0.07) 0%, transparent 55%)' }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 20% 80%, rgba(173, 107, 56, 0.04) 0%, transparent 50%)' }} />

          {/* Decorative grid lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
            <div className="absolute top-[20%] start-0 end-0 h-[1px] bg-silver-800" />
            <div className="absolute top-[40%] start-0 end-0 h-[1px] bg-silver-800" />
            <div className="absolute top-[60%] start-0 end-0 h-[1px] bg-silver-800" />
            <div className="absolute top-[80%] start-0 end-0 h-[1px] bg-silver-800" />
          </div>

          <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-silver-700 to-transparent" />
              <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[5px] font-light">
                معرض الأعمال
              </span>
              <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-silver-700 to-transparent" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-[clamp(30px,5.5vw,56px)] font-bold text-silver-100 leading-[1.25] mb-7"
            >
              سجل حافل من
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-accent">المشاريع الناجحة</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={heroInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute bottom-[8%] start-0 end-0 h-[35%] bg-accent/10 rounded-sm origin-right"
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-silver-400 text-[15px] sm:text-[17px] font-normal max-w-[580px] mx-auto leading-[1.85] mb-10"
            >
              أكثر من ٤٤ مشروعاً منجزاً بقيمة تتجاوز ٦٥ مليون ريال
              <br className="hidden md:block" />
              في ١٢ مدينة ومحافظة عبر المملكة
            </motion.p>

            {/* Quick stats in hero */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center justify-center gap-8 sm:gap-12 mb-12"
            >
              {[
                { num: '٤٤+', label: 'مشروع' },
                { num: '٦٥+', label: 'مليون ر.س' },
                { num: '١٢+', label: 'مدينة' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-[24px] sm:text-[28px] font-bold text-accent font-[var(--font-mono)]" style={{ direction: 'ltr', display: 'inline-block' }}>{s.num}</div>
                  <div className="text-silver-600 text-[11px] sm:text-[12px] mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-silver-600 text-[11px] tracking-widest font-light">اكتشف مشاريعنا</span>
                <div className="w-[1px] h-6 bg-gradient-to-b from-silver-600 to-transparent" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── Stats Band ─── */}
        <section ref={statsRef} className="bg-bg-primary py-16 md:py-20 border-t border-b border-silver-800/30">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {PORTFOLIO_STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={statsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center relative"
                >
                  <div className="text-[32px] sm:text-[36px] md:text-[42px] font-bold text-silver-100 mb-2 tracking-tight font-[var(--font-mono)]">
                    <AnimatedNumber target={stat.target ?? 0} suffix={stat.suffix} />
                  </div>
                  <p className="text-silver-300 text-[12px] sm:text-[13px] font-normal leading-[1.7] max-w-[180px] mx-auto">
                    {stat.label}
                  </p>
                  {i < PORTFOLIO_STATS.length - 1 && (
                    <div className="hidden lg:block absolute start-0 top-[15%] bottom-[15%] w-[1px] bg-silver-800/50" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Featured Project ─── */}
        <section ref={featuredRef} className="bg-bg-primary py-20 md:py-28">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={featuredInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-10 md:mb-14"
            >
              <div className="w-8 h-[1px] bg-accent/40" />
              <span className="text-silver-400 text-[11px] sm:text-[13px] tracking-[4px] font-light">
                مشروع مميز
              </span>
            </motion.div>

            <FeaturedProject project={featuredProject} />
          </div>
        </section>

        {/* ─── Service Summary (3 type cards) ─── */}
        <section ref={summaryRef} className="bg-bg-secondary/25 border-t border-b border-silver-800/25 py-20 md:py-24">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7">
              {([
                { type: 'سكراب' as const, label: 'صفقات السكراب', desc: 'شراء ومعالجة وفرز المعادن من المنشآت والمصانع', color: 'var(--color-accent)' },
                { type: 'هدم' as const, label: 'مشاريع الهدم', desc: 'إزالة المنشآت واستخلاص المواد القابلة للتدوير', color: 'var(--color-bronze-300)' },
                { type: 'حفر' as const, label: 'أعمال الحفر', desc: 'حفر الأساسات وإزالة التربة بمعدات متخصصة', color: '#4ade80' },
              ]).map((item, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={summaryInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  onClick={() => { setFilter(item.type); setActiveYear('all'); document.getElementById('projects-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="bg-bg-primary/70 border border-silver-800/20 p-7 sm:p-8 rounded-xl text-start cursor-pointer transition-all duration-300 hover:border-silver-700/35 hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center border border-silver-800/25 transition-colors duration-300 group-hover:border-silver-700/40" style={{ backgroundColor: `color-mix(in srgb, ${item.color} 8%, transparent)`, color: item.color }}>
                      <TypeIcon type={item.type} size={22} />
                    </div>
                    <span className="text-[28px] font-bold font-[var(--font-mono)] transition-colors duration-300" style={{ color: item.color, direction: 'ltr', display: 'inline-block' }}>
                      {projectsByType[item.type]}
                    </span>
                  </div>
                  <h3 className="text-silver-100 text-[16px] font-semibold mb-2">{item.label}</h3>
                  <p className="text-silver-400 text-[13px] leading-[1.7] font-normal">{item.desc}</p>
                  <div className="flex items-center gap-2 mt-5 text-accent text-[12px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>عرض المشاريع</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Cities Marquee ─── */}
        <section className="bg-bg-primary py-10 md:py-14 border-b border-silver-800/25 overflow-hidden">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-3 mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-silver-600 text-[13px] font-normal">المدن التي عملنا فيها</span>
            </div>
          </div>
          <CitiesMarquee />
        </section>

        {/* ─── Projects Grid ─── */}
        <section id="projects-grid" className="bg-bg-primary py-20 md:py-28">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            {/* Section header */}
            <div className="mb-12 md:mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-silver-700/50" />
                <span className="text-silver-600 text-[11px] tracking-[4px] font-light">كل المشاريع</span>
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-silver-100 mb-2">
                    المشاريع المنجزة
                  </h2>
                  <p className="text-silver-400 text-[14px]">
                    <span style={{ direction: 'ltr', display: 'inline-block' }}>{filtered.length}</span> مشروع {filter !== 'all' && `— ${filter}`} {activeYear !== 'all' && `— ${activeYear}`}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Type filter */}
                  <div className="inline-flex bg-bg-secondary/60 border border-silver-800/20 p-1 rounded-xl flex-wrap">
                    {typeFilters.map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`flex items-center gap-2 px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] transition-all duration-300 cursor-pointer rounded-[10px] ${
                          filter === f.key
                            ? 'bg-accent text-silver-50 shadow-sm font-semibold'
                            : 'text-silver-400 hover:text-silver-300'
                        }`}
                      >
                        {f.icon}
                        <span className="hidden sm:inline">{f.label}</span>
                        <span className="sm:hidden">{f.key === 'all' ? 'الكل' : f.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Year filter */}
                  <YearNavigator
                    years={['all', ...allYears]}
                    activeYear={activeYear}
                    onSelect={setActiveYear}
                  />
                </div>
              </div>
            </div>

            {/* Grid */}
            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={`${filter}-${activeYear}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
                >
                  {filtered.map((project, i) => (
                    <ProjectCard key={project.id} project={project} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-24"
                >
                  <div className="w-16 h-16 bg-bg-secondary/40 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <p className="text-silver-400 text-lg mb-2">لا توجد مشاريع بهذا التصنيف</p>
                  <p className="text-silver-600 text-[14px]">جرّب تغيير الفلتر لاستعراض مشاريع أخرى</p>
                  <button
                    onClick={() => { setFilter('all'); setActiveYear('all'); }}
                    className="mt-6 px-5 py-2.5 text-[13px] text-accent border border-accent/25 rounded-lg hover:bg-accent/10 transition-all duration-300 cursor-pointer"
                  >
                    عرض جميع المشاريع
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ─── CTA Section ─── */}
        <section className="relative bg-bg-secondary/30 border-t border-silver-800/30 py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(201, 150, 45, 0.04) 0%, transparent 60%)' }} />

          <div className="relative z-10 max-w-[700px] mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-4 mb-7">
              <div className="w-10 h-[1px] bg-silver-800" />
              <span className="text-silver-600 text-[11px] tracking-[4px] font-light">ابدأ الآن</span>
              <div className="w-10 h-[1px] bg-silver-800" />
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-[36px] font-bold text-silver-100 leading-[1.35] mb-5">
              مستعد تكون جزء من
              <br />
              <span className="text-accent">القصة القادمة</span>؟
            </h2>

            <p className="text-silver-400 text-[15px] sm:text-[16px] leading-[1.8] font-normal mb-12 max-w-[480px] mx-auto">
              فرص استثمارية جديدة تُطرح باستمرار — استثمر معنا أو تواصل لتقييم مشروعك
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/invest"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 text-[14px] font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                  color: 'var(--color-bronze-950)',
                  boxShadow: '0 4px 24px rgba(201, 150, 45, 0.25)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                استثمر في الفرص المتاحة
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 text-[14px] font-medium text-silver-300 border border-silver-800/40 hover:border-silver-700/60 hover:text-silver-100 transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderRadius: '12px' }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-green-400">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
