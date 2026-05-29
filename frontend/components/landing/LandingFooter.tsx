import Link from 'next/link';
import Logo from '@/components/Logo';

export default function LandingFooter() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] py-14 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2 space-y-4">
            <Logo size={30} />
            <p className="text-[#8A94A6] text-sm leading-relaxed max-w-xs">
              Fast, low-cost cross-border payments from the UK to Africa.
              Send money home the smarter way.
            </p>
            <div className="flex mb-0.5">
              {'★★★★★'.split('').map((s, i) => <span key={i} className="text-yellow-400">{s}</span>)}
            </div>
            <p className="text-xs text-[#8A94A6]">Trusted by thousands of customers like you.</p>
          </div>
          <div className="lg:col-span-3 grid grid-cols-3 gap-8">
            <div>
              <p className="text-[#0D1B3E] font-bold text-sm mb-4">Company</p>
              <ul className="space-y-2.5">
                <li><Link href="/about" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">About Us</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Careers</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Press</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Security</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Privacy</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Terms</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[#0D1B3E] font-bold text-sm mb-4">Product</p>
              <ul className="space-y-2.5">
                <li><a href="#send-money" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Send Money</a></li>
                <li><Link href="/register" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Top Up</Link></li>
                <li><a href="#send-money" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Exchange Rates</a></li>
                <li><Link href="/register" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Transactions</Link></li>
                <li><Link href="/help" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Help Centre</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[#0D1B3E] font-bold text-sm mb-4">Contact</p>
              <ul className="space-y-2.5">
                <li><a href="mailto:support@crosspay.io" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">support@crosspay.io</a></li>
                <li><Link href="/help" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Help Centre</Link></li>
                <li><Link href="/help#faq" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">FAQs</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">WhatsApp</Link></li>
                <li><Link href="/coming-soon" className="text-sm text-[#8A94A6] hover:text-[#0067F5] transition-colors">Feedback</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 mb-8">
          {['𝕏', 'f', 'in', '✈', '📷'].map((icon, i) => (
            <button key={i} className="w-9 h-9 rounded-full bg-[#F7F9FF] border border-[#E2E8F0] flex items-center justify-center text-[#8A94A6] hover:text-[#0067F5] hover:border-[#0067F5] transition-all">
              {icon}
            </button>
          ))}
        </div>
        <div className="border-t border-[#E2E8F0] pt-8">
          <p className="text-xs text-[#8A94A6] leading-relaxed mb-2">
            CrossPay is a demo portfolio project and is not a regulated financial service.
            All transfers are simulated using sandbox payment environments.
          </p>
          <p className="text-xs text-[#8A94A6]">© {new Date().getFullYear()} CrossPay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
