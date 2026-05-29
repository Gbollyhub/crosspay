import Link from 'next/link';
import Logo from '@/components/Logo';

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-[var(--font-exo2)]">
      {/* Minimal nav */}
      <nav className="px-6 h-16 flex items-center border-b border-[#E2E8F0]">
        <Link href="/"><Logo size={28} /></Link>
      </nav>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-lg text-center space-y-7">
          {/* Decorative blob */}
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[#EEF4FF] blur-xl scale-150" />
            <span className="relative text-5xl">🚧</span>
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#EEF4FF] border border-[#C7DCFF] rounded-full px-4 py-1.5 text-sm text-[#0067F5] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0067F5] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0067F5]" />
              </span>
              In progress
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold text-[#0D1B3E] leading-tight">
              This page is on its way
            </h1>

            <p className="text-[#8A94A6] text-lg leading-relaxed">
              We&apos;re working hard to build this out. In the meantime, you can still send money, top up your wallet, and manage your account.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <button className="bg-[#0067F5] text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95">
                Back to home
              </button>
            </Link>
            <Link href="/help">
              <button className="border border-[#E2E8F0] text-[#0D1B3E] font-semibold px-8 py-3.5 rounded-2xl hover:border-[#0067F5] hover:text-[#0067F5] transition-all">
                Visit Help Centre
              </button>
            </Link>
          </div>

          {/* Quick links */}
          <div className="pt-4 border-t border-[#E2E8F0]">
            <p className="text-sm text-[#8A94A6] mb-4">Other things you can do right now:</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '💸 Send money', href: '/send' },
                { label: '💳 Top up wallet', href: '/top-up' },
                { label: '📊 View transactions', href: '/transactions' },
                { label: '❓ Get help', href: '/help' },
              ].map((l) => (
                <Link key={l.href} href={l.href}>
                  <div className="bg-[#F7F9FF] rounded-xl px-4 py-3 text-sm font-medium text-[#0D1B3E] hover:bg-[#EEF4FF] hover:text-[#0067F5] transition-colors text-center border border-[#E2E8F0]">
                    {l.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="px-6 py-6 border-t border-[#E2E8F0] text-center">
        <p className="text-xs text-[#8A94A6]">© {new Date().getFullYear()} CrossPay. Demo portfolio project.</p>
      </footer>
    </div>
  );
}
