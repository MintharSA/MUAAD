'use client';

import { useEffect, useState } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className="w-12 h-12 mx-auto rounded-full bg-bronze-500/10 flex items-center justify-center mb-8">
          <span className="text-bronze-400 text-lg">!</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-silver-100 mb-4 tracking-tight">
          حدث خطأ غير متوقع
        </h1>

        <p className="text-silver-500 mb-10 font-normal leading-relaxed">
          نعتذر عن هذا الخطأ. يرجى المحاولة مرة أخرى.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="px-8 py-3 text-sm font-semibold transition-colors duration-300 cursor-pointer hover:shadow-[var(--shadow-glow)]"
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
              color: 'var(--color-bronze-950)',
            }}
          >
            إعادة المحاولة
          </button>

          <a
            href="/"
            className="px-8 py-3 text-sm font-medium text-silver-500 hover:text-silver-300 transition-colors duration-300"
          >
            العودة إلى الرئيسية
          </a>
        </div>

        {error.message && (
          <div className="mt-10">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-xs text-silver-600 hover:text-silver-400 transition-colors cursor-pointer"
            >
              {showDetails ? 'إخفاء التفاصيل' : 'عرض تفاصيل الخطأ'}
            </button>
            {showDetails && (
              <pre dir="ltr" className="mt-4 p-4 bg-bg-secondary border border-silver-800/30 text-xs text-silver-400 overflow-x-auto text-left max-h-40" style={{ borderRadius: '12px' }}>
                {error.message}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
