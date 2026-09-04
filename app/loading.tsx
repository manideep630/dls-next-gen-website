export default function GlobalLoading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-4 border-gold-500/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gold-500 animate-spin" />
        </div>
        <p className="text-sm font-semibold tracking-wide text-navy-900/70 uppercase">
          Loading…
        </p>
      </div>
    </div>
  );
}
