'use client';
import { useRouter } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';

export default function Footer() {
  const router = useRouter();

  const handleNavClick = (href: string) => {
    if (href.startsWith('/')) {
      router.push(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-bronze-950 border-t border-silver-800/30" role="contentinfo">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-12 gap-y-14 md:gap-20 mb-16 md:mb-24">
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl md:text-2xl font-bold text-silver-100 tracking-tight block mb-4 md:mb-5">مُعاد</span>
            <p className="text-silver-500 text-[14px] md:text-[15px] font-normal max-w-xs leading-[1.8] mb-6 md:mb-8">
              نعيد تدوير المعادن إلى ذهب عبر مزادات حكومية رسمية ومنهجية تقييم منضبطة
            </p>
          </div>

          <div>
            <h4 className="text-silver-100 text-[13px] md:text-sm font-semibold mb-4 md:mb-5 tracking-wide">التنقل</h4>
            <div className="flex flex-col gap-3.5">
              {NAV_LINKS.slice(1).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-[13px] md:text-sm text-silver-500 hover:text-silver-300 transition-colors duration-300 font-normal"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-silver-100 text-[13px] md:text-sm font-semibold mb-4 md:mb-5 tracking-wide">المنصات</h4>
            <div className="flex flex-col gap-3.5">
              <a href="https://etimad.sa" target="_blank" rel="noopener noreferrer" className="text-[13px] md:text-sm text-silver-500 hover:text-silver-300 transition-colors duration-300 font-normal">
                منصة اعتماد
              </a>
              <a href="#" className="text-[13px] md:text-sm text-silver-500 hover:text-silver-300 transition-colors duration-300 font-normal">
                منصة تعميد
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-silver-100 text-[13px] md:text-sm font-semibold mb-4 md:mb-5 tracking-wide">تواصل</h4>
            <div className="flex flex-col gap-3.5">
              <a href="mailto:info@minthar.net" className="text-[13px] md:text-sm text-silver-500 hover:text-silver-300 transition-colors duration-300 font-normal">
                info@minthar.net
              </a>
              <a href="tel:+966541199888" dir="ltr" className="text-[13px] md:text-sm text-silver-500 hover:text-silver-300 transition-colors duration-300 font-normal inline-block">
                +966 541 199 888
              </a>
            </div>

            <div className="flex gap-4 mt-6">
              <a href="#" className="text-silver-600 hover:text-silver-300 transition-colors duration-300" aria-label="تويتر">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-silver-600 hover:text-silver-300 transition-colors duration-300" aria-label="لينكدإن">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-silver-800/30 pt-8 md:pt-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-silver-600 text-[11px] md:text-xs font-normal order-2 sm:order-1">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} —{' '}
            <a
              href="https://www.minthar.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-silver-300 transition-colors"
            >
              شركة منظار القابضة
            </a>
          </p>
          <a
            href="https://www.minthar.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-silver-600 hover:text-silver-300 transition-colors duration-300 order-1 sm:order-2"
          >
            <span className="text-[11px] md:text-xs font-normal tracking-[2px]">MINTHAR</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
