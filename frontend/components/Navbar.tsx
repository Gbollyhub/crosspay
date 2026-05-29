'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { href: '/dashboard', label: 'Home' },
  { href: '/send', label: 'Send Money' },
  { href: '/transactions', label: 'Transactions' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E8ECF4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href={user ? '/dashboard' : '/'}><Logo size={28} /></Link>

        {user ? (
          <>
            <div className="hidden sm:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className={[
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-[#EEF1F8] text-[#0067F5]'
                      : 'text-[#8A94A6] hover:text-[#1B2559] hover:bg-[#F5F6FA]',
                  ].join(' ')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-sm text-[#8A94A6]">{user.firstName}</span>
              <button
                onClick={logout}
                className="text-sm font-semibold text-[#8A94A6] border border-[#D8DCE8] px-4 py-2 rounded-lg hover:bg-[#EEF1F8] transition-colors"
              >
                Sign out
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link href="/login">
              <button className="text-sm font-semibold text-[#0067F5] hover:underline px-4 py-2">Log in</button>
            </Link>
            <Link href="/register">
              <button className="bg-[#0067F5] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#0055D4] transition-colors">
                Sign up
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
