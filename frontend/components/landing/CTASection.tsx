import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-24 px-6 bg-[#0D1B3E] relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#0067F5]/20 blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#0067F5]/15 blur-3xl -translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-7">
        <p className="text-white/50 text-xl font-medium">Your future won&apos;t wait.</p>
        <Link href="/register">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold text-white hover:text-white/90 transition-colors cursor-pointer leading-tight">
            → Start sending<br />
            today
          </h2>
        </Link>
        <p className="text-white/40 text-sm">Free to sign up · No minimum balance · Under 2 minutes</p>
        <Link href="/register">
          <button className="bg-[#0067F5] text-white font-bold px-10 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-900/50 active:scale-95 text-base">
            Get started for free ↗
          </button>
        </Link>
      </div>
    </section>
  );
}
