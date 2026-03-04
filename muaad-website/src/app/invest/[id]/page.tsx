'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { OPPORTUNITIES } from '@/lib/constants';
import type { Opportunity, OpportunityFile } from '@/types';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

function StatusBadge({ status }: { status: Opportunity['status'] }) {
  const config = {
    open: { label: 'متاح للاستثمار', bg: 'bg-green-900/20', text: 'text-green-400', border: 'border-green-700/30' },
    funded: { label: 'اكتمل التمويل', bg: 'bg-bronze-900/20', text: 'text-accent-soft', border: 'border-bronze-700/30' },
    closed: { label: 'مغلق', bg: 'bg-bronze-800/30', text: 'text-silver-500', border: 'border-silver-800/30' },
  };
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-medium tracking-wide border rounded-full ${c.bg} ${c.text} ${c.border}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {c.label}
    </span>
  );
}

function FileIcon({ type }: { type: OpportunityFile['type'] }) {
  if (type === 'pdf') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-red-400">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    );
  }
  if (type === 'image') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-400">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    );
  }
    return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-500">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function ProgressBar({ percentage }: { percentage: number }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-silver-500 text-[13px]">نسبة التمويل</span>
        <span className="text-silver-100 text-[15px] font-bold" style={{ direction: 'ltr', display: 'inline-block' }}>
          {percentage}٪
        </span>
      </div>
      <div className="w-full h-3 bg-bronze-800/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
          className="h-full rounded-full"
          style={{
            background: percentage >= 100
              ? 'linear-gradient(90deg, var(--color-accent), var(--color-accent-bright))'
              : 'linear-gradient(90deg, var(--color-bronze-400), var(--color-bronze-300))',
          }}
        />
      </div>
    </div>
  );
}

export default function OpportunityDetailPage() {
  const params = useParams();
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef, { once: true, margin: '-60px' });

  const opportunity = OPPORTUNITIES.find((o) => o.id === params.id);

  if (!opportunity) {
    return (
      <>
        <Navbar />
        <main id="main" className="min-h-screen bg-bg-primary flex items-center justify-center pt-28">
          <div className="text-center px-6">
            <h1 className="text-3xl font-bold text-silver-100 mb-4">الفرصة غير موجودة</h1>
            <p className="text-silver-500 mb-8">لم نتمكن من العثور على الفرصة المطلوبة</p>
            <Link
              href="/invest"
              className="inline-flex items-center gap-2 text-silver-50 px-8 py-3 text-sm font-semibold rounded-[10px] transition-colors duration-300"
              style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))' }}
            >
              العودة لصفحة الفرص
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main id="main">
        <section className="bg-bg-primary pt-28 pb-12 md:pt-36 md:pb-16">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link
                href="/invest"
                className="inline-flex items-center gap-2 text-silver-500 text-[13px] hover:text-silver-300 transition-colors duration-300 mb-8 md:mb-10"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                العودة لصفحة الفرص
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <StatusBadge status={opportunity.status} />
              <span className="inline-flex px-3 py-1.5 text-[11px] font-medium tracking-wide bg-bronze-800/20 text-silver-400 border border-silver-800/30 rounded-full">
                {opportunity.type}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-[clamp(26px,4vw,42px)] font-bold text-silver-100 leading-[1.3] mb-4"
            >
              {opportunity.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-2 mb-4"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-silver-500 text-[14px]">{opportunity.location}</span>
              <span className="text-silver-700 mx-2">|</span>
              <span className="text-silver-500 text-[14px]" style={{ direction: 'ltr', display: 'inline-block' }}>{opportunity.postedDate}</span>
            </motion.div>
          </div>
        </section>

        <section className="bg-bg-primary pb-20 md:pb-28" ref={contentRef}>
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 md:gap-12">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="bg-bg-secondary border border-silver-800/20 p-7 sm:p-9 rounded-xl"
                >
                  <h2 className="text-xl font-bold text-silver-100 mb-5">وصف الفرصة</h2>
                  <p className="text-silver-400 text-[15px] leading-[1.9] font-normal">
                    {opportunity.description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-bg-secondary border border-silver-800/20 p-7 sm:p-9 rounded-xl"
                >
                  <h2 className="text-xl font-bold text-silver-100 mb-5">أبرز المميزات</h2>
                  <ul className="space-y-4">
                    {opportunity.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-accent mt-0.5 text-sm shrink-0">&#10003;</span>
                        <span className="text-silver-400 text-[15px] leading-[1.7]">{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-bg-secondary border border-silver-800/20 p-7 sm:p-9 rounded-xl"
                >
                  <h2 className="text-xl font-bold text-silver-100 mb-6">الملفات والتقارير</h2>
                  <div className="space-y-3">
                    {opportunity.files.map((file, i) => (
                      <a
                        key={i}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-bg-primary/60 border border-silver-800/15 hover:border-bronze-600/30 transition-all duration-300 group rounded-lg"
                      >
                        <div className="w-10 h-10 bg-bronze-800/30 border border-silver-800/20 rounded-lg flex items-center justify-center shrink-0">
                          <FileIcon type={file.type} />
                        </div>
                        <span className="text-silver-300 text-[14px] font-medium group-hover:text-silver-100 transition-colors">{file.name}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 mr-auto shrink-0 group-hover:text-silver-300 transition-colors" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="lg:sticky lg:top-28 space-y-6 self-start">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="bg-bg-secondary border border-silver-800/20 p-7 sm:p-8 rounded-xl"
                >
                  <ProgressBar percentage={opportunity.fundedPercentage} />

                  <div className="grid grid-cols-2 gap-x-4 gap-y-6 mt-8">
                    <div>
                      <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">المبلغ المستهدف</span>
                      <span className="text-silver-100 text-[16px] font-bold">{opportunity.targetAmount}</span>
                    </div>
                    <div>
                      <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">المموّل</span>
                      <span className="text-silver-100 text-[16px] font-bold">{opportunity.fundedAmount}</span>
                    </div>
                    <div>
                      <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">العائد المتوقع</span>
                      <span className="text-accent text-[16px] font-bold" style={{ direction: 'ltr', display: 'inline-block' }}>
                        {opportunity.expectedReturn}
                      </span>
                    </div>
                    <div>
                      <span className="text-silver-600 text-[11px] tracking-wide block mb-1.5">المدة المتوقعة</span>
                      <span className="text-silver-100 text-[16px] font-bold">{opportunity.duration}</span>
                    </div>
                  </div>

                  {opportunity.status === 'open' ? (
                    <a
                      href={opportunity.crowdfundingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full mt-8 py-4 text-[14px] font-semibold tracking-wide transition-all duration-300 hover:opacity-90 rounded-[10px]"
                      style={{
                        background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                        color: 'var(--color-bronze-950)',
                        boxShadow: '0 4px 24px rgba(201, 150, 45, 0.3)',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      استثمر الآن عبر المنصة
                    </a>
                  ) : (
                    <div className="mt-8 py-4 text-center text-silver-500 text-[14px] font-medium bg-silver-800/20 border border-silver-800/20 rounded-[10px]">
                      {opportunity.status === 'funded' ? 'اكتمل تمويل هذه الفرصة' : 'هذه الفرصة مغلقة حالياً'}
                    </div>
                  )}

                  <p className="text-silver-600 text-[11px] text-center mt-4 leading-[1.6]">
                    سيتم توجيهك لمنصة التمويل الجماعي المعتمدة
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="bg-bg-secondary/80 border border-silver-800/15 p-6 rounded-xl"
                >
                  <div className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-silver-600 shrink-0 mt-0.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <div>
                      <h4 className="text-silver-300 text-[13px] font-semibold mb-2">ضمان حماية الأموال</h4>
                      <p className="text-silver-500 text-[12px] leading-[1.7]">
                        في حال عدم اكتمال التمويل (أقل من ٥٠٪)، تُسترجع أموال الممولين كاملة وتتحمل مُعاد خسارة الضمان
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
