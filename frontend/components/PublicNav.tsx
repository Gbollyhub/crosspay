'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { useAuth } from '@/context/AuthContext';

export default function PublicNav() {
  const { user, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]' : 'bg-white border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/"><Logo size={30} /></Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-[#8A94A6] font-medium">
            <a href="/#send-money" className="hover:text-[#0D1B3E] transition-colors">Send Money</a>
            <a href="/#corridors" className="hover:text-[#0D1B3E] transition-colors">Corridors</a>
            <a href="/#send-money" className="hover:text-[#0D1B3E] transition-colors">Rates</a>
            <Link href="/about" className="hover:text-[#0D1B3E] transition-colors">About</Link>
            <Link href="/help" className="hover:text-[#0D1B3E] transition-colors">Help</Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!loading && (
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
  );
}
