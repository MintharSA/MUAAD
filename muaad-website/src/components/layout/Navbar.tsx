'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { NAV_LINKS, WHATSAPP_URL } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      if (!isHomePage) return;
      const hashLinks = NAV_LINKS.filter((l) => l.href.startsWith('#'));
      const sections = hashLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage && pathname.startsWith('/invest')) {
      setActiveSection('/invest');
    } else if (!isHomePage && pathname.startsWith('/portfolio')) {
      setActiveSection('/portfolio');
    } else if (isHomePage) {
      setActiveSection('#hero');
    }
  }, [pathname, isHomePage]);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeMobileMenu(); return; }
      if (e.key === 'Tab' && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>('a[href], button');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = ''; };
  }, [mobileOpen, closeMobileMenu]);

  const isPageLink = (href: string) => href.startsWith('/');

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (isPageLink(href)) {
      router.push(href);
      return;
    }
    if (!isHomePage) {
      router.push(`/${href}`);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-0 inset-x-0 z-50"
      >
        <div className="max-w-[1200px] mx-auto px-4 pt-4">
          <nav
            className="relative px-5 lg:px-7 h-[60px] grid grid-cols-[auto_1fr_auto] items-center gap-6 transition-all duration-500"
            style={{
              borderRadius: '14px',
              backgroundColor: scrolled ? 'rgba(12, 10, 9, 0.92)' : 'rgba(12, 10, 9, 0.5)',
              backdropFilter: scrolled ? 'blur(32px) saturate(1.4)' : 'blur(16px) saturate(1.2)',
              WebkitBackdropFilter: scrolled ? 'blur(32px) saturate(1.4)' : 'blur(16px) saturate(1.2)',
              border: `1px solid ${scrolled ? 'rgba(201, 150, 45, 0.1)' : 'rgba(255, 255, 255, 0.06)'}`,
              boxShadow: scrolled
                ? '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 0.5px rgba(201, 150, 45, 0.06) inset'
                : '0 4px 16px rgba(0, 0, 0, 0.15)',
            }}
            aria-label="التنقل الرئيسي"
          >
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); isHomePage ? handleNavClick('#hero') : router.push('/'); }}
              className="flex items-center shrink-0 group"
              aria-label="مُعاد — الصفحة الرئيسية"
            >
              <span className="relative inline-block leading-none select-none" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)' }}>
                <span
                  className="absolute inset-x-0 bottom-[6%] h-[36%] transition-all duration-300 group-hover:h-[42%]"
                  style={{
                    background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-bright))',
                    borderRadius: '2px',
                    opacity: 0.9,
                  }}
                />
                <span className="relative font-bold text-silver-100" style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
                  مُعاد
                </span>
              </span>
            </a>

            <div className="hidden lg:flex items-center justify-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = isPageLink(link.href)
                  ? pathname.startsWith(link.href)
                  : activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`relative px-4 py-[6px] text-[13px] tracking-wide whitespace-nowrap transition-all duration-300 ${
                      isActive
                        ? 'text-accent font-medium'
                        : 'text-silver-400 hover:text-silver-100 font-light'
                    }`}
                    style={{ borderRadius: '8px' }}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0"
                        style={{
                          borderRadius: '8px',
                          background: 'rgba(201, 150, 45, 0.08)',
                          border: '1px solid rgba(201, 150, 45, 0.15)',
                        }}
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-[1]">{link.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-[7px] text-[12.5px] font-semibold tracking-wide transition-all duration-300 group/cta"
                style={{
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                  color: 'var(--color-bronze-950)',
                  boxShadow: '0 2px 12px rgba(201, 150, 45, 0.2)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(201, 150, 45, 0.35)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(201, 150, 45, 0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                انضم لمُعاد
              </a>

              <button
                ref={menuButtonRef}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden relative w-9 h-9 flex items-center justify-center cursor-pointer"
                style={{ borderRadius: '8px' }}
                aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={mobileOpen}
              >
                <div className="relative w-[18px] h-[14px]">
                  <motion.span
                    animate={mobileOpen
                      ? { rotate: 45, y: 6, width: '100%' }
                      : { rotate: 0, y: 0, width: '100%' }
                    }
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute top-0 right-0 h-[1.5px] bg-silver-300 block rounded-full"
                    style={{ width: '100%' }}
                  />
                  <motion.span
                    animate={mobileOpen
                      ? { opacity: 0, x: 8 }
                      : { opacity: 1, x: 0 }
                    }
                    transition={{ duration: 0.2 }}
                    className="absolute top-1/2 right-0 -translate-y-1/2 h-[1.5px] bg-silver-300 block rounded-full"
                    style={{ width: '70%' }}
                  />
                  <motion.span
                    animate={mobileOpen
                      ? { rotate: -45, y: -6, width: '100%' }
                      : { rotate: 0, y: 0, width: '60%' }
                    }
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute bottom-0 right-0 h-[1.5px] bg-silver-300 block rounded-full"
                  />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="قائمة التنقل"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{
              backgroundColor: 'rgba(12, 10, 9, 0.97)',
              backdropFilter: 'blur(32px)',
            }}
          >
            <div className="flex flex-col items-center justify-center h-full px-8">
              <nav className="flex flex-col items-center gap-2 w-full max-w-[320px]">
                {NAV_LINKS.map((link, i) => {
                  const isActive = isPageLink(link.href)
                    ? pathname.startsWith(link.href)
                    : activeSection === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 + 0.15, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                      className={`group flex items-center gap-4 w-full px-6 py-3 transition-all duration-300 ${
                        isActive
                          ? 'text-accent'
                          : 'text-silver-400 hover:text-silver-100'
                      }`}
                      style={{ borderRadius: '12px' }}
                    >
                      <span
                        className="text-[11px] font-mono tabular-nums transition-colors duration-300"
                        style={{
                          direction: 'ltr',
                          color: isActive
                            ? 'var(--color-accent)'
                            : 'var(--color-silver-500)',
                          opacity: 0.6,
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xl font-light tracking-wide">
                        {link.label}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-dot"
                          className="w-1.5 h-1.5 rounded-full bg-accent mr-auto"
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        />
                      )}
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 + 0.3, duration: 0.4 }}
                className="mt-10 w-full max-w-[320px]"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:opacity-90"
                  style={{
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
                    color: 'var(--color-bronze-950)',
                    boxShadow: '0 4px 24px rgba(201, 150, 45, 0.25)',
                  }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  انضم إلى مجتمع مُعاد
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-12 w-12 h-[1px]"
                style={{
                  background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
                  opacity: 0.4,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
