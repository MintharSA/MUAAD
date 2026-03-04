export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center" role="status" aria-label="جارٍ التحميل">
      <div className="flex flex-col items-center gap-6">
        <span className="text-3xl font-bold text-bronze-300 tracking-tight">مُعاد</span>
        <div className="w-16 h-[1px] bg-silver-800 overflow-hidden rounded-full">
          <div className="h-full bg-accent animate-pulse" style={{ width: '60%' }} />
        </div>
        <span className="sr-only">جارٍ التحميل...</span>
      </div>
    </div>
  );
}
