import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <span className="text-7xl md:text-8xl font-extralight text-silver-700 block leading-none mb-8 font-[var(--font-mono)]">٤٠٤</span>

        <h1 className="text-2xl md:text-3xl font-bold text-silver-100 mb-4 tracking-tight">
          الصفحة غير موجودة
        </h1>

        <p className="text-silver-500 mb-10 font-normal">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        </p>

        <Link
          href="/"
          className="inline-flex items-center px-8 py-3 text-sm font-semibold transition-colors duration-300 hover:shadow-[var(--shadow-glow)]"
          style={{
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-bright))',
            color: 'var(--color-bronze-950)',
          }}
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}
