import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const LINKS = [
  { label: '💸 Send money abroad', href: '/send' },
  { label: '💳 Top up wallet', href: '/top-up' },
  { label: '📊 View all transactions', href: '/transactions' },
];

export default function QuickLinks() {
  return (
    <div className="bg-[#F7F9FF] border border-[#E8EBF0] rounded-2xl p-5 space-y-3">
      <p className="text-xs font-semibold text-[#8A94A6] uppercase tracking-wider">Quick actions</p>
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href}
          className="flex items-center justify-between text-sm font-medium text-[#0D1B3E] hover:text-[#0067F5] transition-colors"
        >
          <span>{l.label}</span>
          <ChevronRight size={14} className="text-[#8A94A6]" />
        </Link>
      ))}
    </div>
  );
}
