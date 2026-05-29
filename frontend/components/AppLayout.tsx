'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useAuth } from '@/context/AuthContext';
import Avatar from './ui/Avatar';
import { LayoutDashboard, Send, ArrowDownLeft, List, LogOut, Menu, X } from 'lucide-react';

const NAV = [
  { href: '/dashboard',    icon: LayoutDashboard, label: 'Overview' },
  { href: '/send',         icon: Send,             label: 'Send Money' },
  { href: '/top-up',       icon: ArrowDownLeft,    label: 'Top Up' },
  { href: '/transactions', icon: List,             label: 'Transactions' },
];

function SidebarLinks({ pathname, onNav }: { pathname: string; onNav?: () => void }) {
  return (
    <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
      {NAV.map(({ href, icon: Icon, label }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} onClick={onNav}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              active
                ? 'bg-[#EEF4FF] text-[#0067F5]'
                : 'text-[#8A94A6] hover:text-[#0D1B3E] hover:bg-[#F7F9FF]'
            }`}
          >
            <Icon size={17} strokeWidth={active ? 2.5 : 2} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex">

      {/* ── Desktop sidebar ──────────────────────── */}
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-[#E8EBF0] fixed inset-y-0 left-0 z-30">
        <div className="px-5 py-5 border-b border-[#E8EBF0]">
          <Link href="/dashboard"><Logo size={28} /></Link>
        </div>

        <SidebarLinks pathname={pathname} />

        {user && (
          <div className="p-3 border-t border-[#E8EBF0] space-y-1">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#F7F9FF]">
              <Avatar firstName={user.firstName} lastName={user.lastName} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0D1B3E] truncate">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-[#8A94A6] truncate">{user.email}</p>
              </div>
            </div>
            <button onClick={logout}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#8A94A6] hover:text-[#DC2626] hover:bg-red-50 transition-all"
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        )}
      </aside>

      {/* ── Mobile top bar ────────────────────────── */}
      <header className="lg:hidden fixed top-0 inset-x-0 h-14 bg-white border-b border-[#E8EBF0] z-40 flex items-center justify-between px-4">
        <Link href="/dashboard"><Logo size={26} /></Link>
        <button onClick={() => setOpen(true)} className="p-1 text-[#8A94A6]"><Menu size={22} /></button>
      </header>

      {/* ── Mobile drawer ─────────────────────────── */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 inset-y-0 w-72 bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8EBF0]">
              <Logo size={26} />
              <button onClick={() => setOpen(false)} className="text-[#8A94A6]"><X size={20} /></button>
            </div>
            <SidebarLinks pathname={pathname} onNav={() => setOpen(false)} />
            {user && (
              <div className="p-3 border-t border-[#E8EBF0] space-y-1">
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#F7F9FF]">
                  <Avatar firstName={user.firstName} lastName={user.lastName} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0D1B3E] truncate">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-[#8A94A6] truncate">{user.email}</p>
                  </div>
                </div>
                <button onClick={logout}
                  className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#8A94A6] hover:text-[#DC2626] hover:bg-red-50 transition-all"
                >
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ── Page content ──────────────────────────── */}
      <div className="flex-1 lg:ml-60 pt-14 lg:pt-0">
        {children}
      </div>
    </div>
  );
}
