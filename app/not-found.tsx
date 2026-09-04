import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-gray-50">
      <div className="w-full max-w-md text-center">
        <div className="mb-6 font-display font-black text-6xl sm:text-7xl text-gold-500 leading-none">
          404
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 mb-3">
          Page not found
        </h1>
        <p className="text-base text-gray-600 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3 text-sm font-bold tracking-wide text-navy-900 shadow-md shadow-gold-500/20 transition hover:bg-gold-400 active:scale-[0.98]"
        >
          Go back Home
        </Link>
      </div>
    </div>
  );
}
