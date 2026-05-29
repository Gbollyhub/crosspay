import Link from 'next/link';
import Image from 'next/image';
import { User } from '@/lib/api';

function HeroImage() {
  return (
    <div className="relative flex justify-center items-center py-8 px-10">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-[#0067F5] opacity-10 blur-3xl" />
      </div>
      <div className="animate-float relative z-10" style={{ animationDuration: '5s' }}>
        <Image
          src="/hero.jpg"
          alt="Person sending money with CrossPay"
          width={420}
          height={520}
          className="rounded-3xl object-cover shadow-2xl"
          priority
        />
        <div className="hidden sm:block absolute -right-8 top-10 animate-float-slow bg-white rounded-2xl shadow-xl px-4 py-3 border border-[#E2E8F0] w-44"
          style={{ animationDelay: '1s' }}>
          <p className="text-xs text-[#8A94A6]">Live rate</p>
          <p className="text-sm font-bold text-[#0D1B3E]">1 GBP = 1,980 NGN</p>
          <span className="text-xs text-green-500 font-semibold">↑ +0.3% today</span>
        </div>
        <div className="hidden sm:block absolute -left-8 bottom-16 animate-float-slow bg-white rounded-2xl shadow-xl px-4 py-3 border border-[#E2E8F0]"
          style={{ animationDelay: '2s' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-base">⚡</div>
            <div>
              <p className="text-xs text-[#8A94A6] leading-none">Delivered</p>
              <p className="text-sm font-bold text-[#0D1B3E]">Under 1 min</p>
            </div>
          </div>
        </div>
        <div className="hidden lg:block absolute -left-6 top-1/2 -translate-y-1/2 animate-float-slow bg-white rounded-2xl shadow-xl px-4 py-3 border border-[#E2E8F0] w-40"
          style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-xs font-semibold text-[#0D1B3E]">Transfer sent!</p>
          </div>
          <p className="text-xs text-[#8A94A6]">-£100 → ₦196,020</p>
        </div>
      </div>
    </div>
  );
}

interface Props {
  user: User | null;
  authLoading: boolean;
}

export default function HeroSection({ user, authLoading }: Props) {
  return (
    <section className="bg-white pt-14 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6" style={{ minHeight: '80vh' }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-7 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-[#EEF4FF] border border-[#C7DCFF] rounded-full px-4 py-1.5 text-sm text-[#0067F5] font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0067F5] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0067F5]" />
            </span>
            Live — UK to Africa transfers
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold text-[#0D1B3E] leading-tight tracking-tight">
            International<br />
            payments<br />for everyone.
          </h1>

          <p className="text-[#8A94A6] text-base sm:text-xl leading-relaxed max-w-lg font-normal">
            Send, save, and spend across the globe in multiple currencies.
            Fast transfers from the UK to Africa — at rates you can trust.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {!authLoading && (
              user ? (
                <Link href="/dashboard">
                  <button className="bg-[#0067F5] text-white font-bold px-8 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95 text-base">
                    Go to dashboard ↗
                  </button>
                </Link>
              ) : (
                <Link href="/register">
                  <button className="bg-[#0067F5] text-white font-bold px-8 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95 text-base">
                    Get started for free ↗
                  </button>
                </Link>
              )
            )}
            <div className="flex items-center gap-3 text-sm text-[#8A94A6]">
              <div className="flex -space-x-2">
                {['seed1', 'seed2', 'seed3', 'seed4'].map((seed, i) => (
                  <Image key={i} src={`https://picsum.photos/seed/${seed}/80/80`}
                    alt="Customer" width={32} height={32}
                    className="rounded-full border-2 border-white object-cover w-8 h-8" />
                ))}
              </div>
              <span>Join <strong className="text-[#0D1B3E]">10,000+</strong> senders</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-2">
            {[
              { icon: '🔒', text: 'Bank-grade security' },
              { icon: '⚡', text: 'Under 1 min delivery' },
              { icon: '💷', text: 'No hidden fees' },
              { icon: '🌍', text: '3 corridors' },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-1.5 text-xs text-[#8A94A6] font-medium">
                <span className="text-base">{b.icon}</span>{b.text}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block animate-slide-up animation-delay-200">
          <HeroImage />
        </div>
      </div>
    </section>
  );
}
