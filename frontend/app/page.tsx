'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import HeroSection from '@/components/landing/HeroSection';
import RateTicker from '@/components/landing/RateTicker';
import RateCalculator from '@/components/landing/RateCalculator';
import FeaturesSection from '@/components/landing/FeaturesSection';
import CommunityStrip from '@/components/landing/CommunityStrip';
import StatsSection from '@/components/landing/StatsSection';
import CorridorExplorer from '@/components/landing/CorridorExplorer';
import HowItWorks from '@/components/landing/HowItWorks';
import UseCases from '@/components/landing/UseCases';
import Testimonials from '@/components/landing/Testimonials';
import CTASection from '@/components/landing/CTASection';
import LandingFooter from '@/components/landing/LandingFooter';

export default function LandingPage() {
  const { user, loading: authLoading } = useAuth();
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white font-[var(--font-poppins)]">

      {/* NAVBAR */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${navScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]' : 'bg-white border-b border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/"><Logo size={30} /></Link>
            <div className="hidden md:flex items-center gap-6 text-sm text-[#8A94A6] font-medium">
              <a href="#send-money" className="hover:text-[#0D1B3E] cursor-pointer transition-colors">Send Money</a>
              <a href="#corridors" className="hover:text-[#0D1B3E] cursor-pointer transition-colors">Corridors</a>
              <a href="#send-money" className="hover:text-[#0D1B3E] cursor-pointer transition-colors">Rates</a>
              <Link href="/about" className="hover:text-[#0D1B3E] cursor-pointer transition-colors">About</Link>
              <Link href="/help" className="hover:text-[#0D1B3E] cursor-pointer transition-colors">Help</Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {!authLoading && (
              user ? (
                <Link href="/dashboard">
                  <button className="bg-[#0067F5] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95">
                    Dashboard →
                  </button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <button className="text-[#0067F5] text-sm font-semibold px-4 py-2 hover:underline">Log in</button>
                  </Link>
                  <Link href="/register">
                    <button className="bg-[#0067F5] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95">
                      Sign up free
                    </button>
                  </Link>
                </>
              )
            )}
          </div>
        </div>
      </nav>

      <HeroSection user={user} authLoading={authLoading} />
      <RateTicker />

      <section id="send-money" className="py-24 px-4 sm:px-6 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-start">
          <div className="space-y-7">
            <p className="text-[#0067F5] text-sm font-bold uppercase tracking-widest">Live calculator</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight">
              Send money<br />in minutes.
            </h2>
            <p className="text-[#8A94A6] text-lg leading-relaxed">
              See exactly what your recipient gets before you send.
              No surprises — just the best rate, every time.
            </p>
            <div className="space-y-4">
              {[
                { icon: '⚡', title: 'Under 1 minute delivery', desc: 'Faster than any bank wire.' },
                { icon: '💸', title: 'Save up to 60%', desc: 'Vs. traditional bank transfers.' },
                { icon: '🌍', title: '3 African corridors', desc: 'Nigeria, Ghana, Kenya — more soon.' },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-xl shrink-0">{f.icon}</div>
                  <div>
                    <p className="font-bold text-[#0D1B3E]">{f.title}</p>
                    <p className="text-[#8A94A6] text-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <RateCalculator />
          </div>
        </div>
      </section>

      <FeaturesSection />
      <CommunityStrip />
      <StatsSection />
      <CorridorExplorer />
      <HowItWorks />
      <UseCases />
      <Testimonials />
      <CTASection />
      <LandingFooter />
    </div>
  );
}
