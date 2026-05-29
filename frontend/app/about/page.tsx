import Image from 'next/image';
import Link from 'next/link';
import PublicNav from '@/components/PublicNav';

const VALUES = [
  {
    icon: '🌍',
    color: 'bg-blue-50',
    title: 'Borderless by design',
    desc: 'We build every feature with international users in mind. No friction, no confusion — just fast, clear money movement across borders.',
  },
  {
    icon: '💙',
    color: 'bg-indigo-50',
    title: 'People over profit',
    desc: "We keep fees low because we believe the person sending money home shouldn't be penalised for caring. Every penny saved matters.",
  },
  {
    icon: '🔒',
    color: 'bg-green-50',
    title: 'Trust is everything',
    desc: 'Security and transparency are non-negotiable. You always see the rate, fee, and amount before you confirm — no nasty surprises.',
  },
  {
    icon: '⚡',
    color: 'bg-yellow-50',
    title: 'Speed with purpose',
    desc: 'Transfers in under a minute because time matters. When you need money to arrive, waiting days is simply not acceptable.',
  },
];

const TEAM = [
  { name: 'Amara Diallo', role: 'Co-founder & CEO', flag: '🇬🇳', seed: 'amara-ceo-african' },
  { name: 'James Okoye', role: 'Co-founder & CTO', flag: '🇳🇬', seed: 'james-tech-london' },
  { name: 'Priya Mensah', role: 'Head of Product', flag: '🇬🇭', seed: 'priya-product-woman' },
  { name: 'Tom Ashworth', role: 'Head of Compliance', flag: '🇬🇧', seed: 'tom-compliance-man' },
];

const MILESTONES = [
  { year: '2023', title: 'Founded in London', desc: 'CrossPay was born out of frustration with expensive, slow bank transfers.' },
  { year: '2024', title: 'First 1,000 users', desc: 'Launched our Nigeria and Ghana corridors, onboarding our first thousand customers.' },
  { year: '2024', title: 'Kenya corridor live', desc: 'Expanded to East Africa, adding KES transfers and M-Pesa support.' },
  { year: '2025', title: '10,000+ senders', desc: 'Crossed 10,000 active users and £5M in total transfers processed.' },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-[var(--font-exo2)]">
      <PublicNav />

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="bg-white pt-20 pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-7">
          <div className="inline-flex items-center gap-2 bg-[#EEF4FF] border border-[#C7DCFF] rounded-full px-4 py-1.5 text-sm text-[#0067F5] font-semibold">
            🌍 Our story
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold text-[#0D1B3E] leading-tight tracking-tight">
            Money should move<br />
            <span className="text-[#0067F5]">as freely as people do.</span>
          </h1>
          <p className="text-[#8A94A6] text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            We&apos;re a London-based fintech on a mission to make cross-border payments fair, fast, and transparent for everyone — starting with the UK-Africa corridor.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link href="/register">
              <button className="bg-[#0067F5] text-white font-semibold px-8 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95">
                Join CrossPay
              </button>
            </Link>
            <Link href="/help">
              <button className="border border-[#E2E8F0] text-[#0D1B3E] font-semibold px-8 py-4 rounded-2xl hover:border-[#0067F5] hover:text-[#0067F5] transition-all">
                Talk to us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ───────────────────────────────── */}
      <section className="bg-[#0D1B3E] py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: '2023', label: 'Founded' },
            { value: '10k+', label: 'Active users' },
            { value: '3', label: 'Corridors' },
            { value: '< 1 min', label: 'Avg. delivery' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-semibold text-white">{s.value}</p>
              <p className="text-white/50 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── OUR STORY ─────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest">Our story</p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight">
              Born from a phone call home
            </h2>
            <p className="text-[#8A94A6] text-lg leading-relaxed">
              It started with a £100 transfer that cost £12 in fees and took three days to arrive. Our founder Amara had just moved to London and wanted to send money to his mother in Guinea. The experience was awful.
            </p>
            <p className="text-[#8A94A6] text-lg leading-relaxed">
              CrossPay was built to fix that. We brought together a team of engineers, payments specialists, and people who have personally felt the pain of expensive remittances. We set out to build something better — something we&apos;d want to use ourselves.
            </p>
            <p className="text-[#8A94A6] text-lg leading-relaxed">
              Today we serve thousands of customers sending money from the UK to Nigeria, Ghana, and Kenya. We keep our fees honest, our rates competitive, and our transfers fast — because that&apos;s what our community deserves.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 rounded-full bg-[#0067F5] opacity-8 blur-3xl" />
            </div>
            <Image
              src="/london.jpg"
              alt="CrossPay team in London"
              width={600}
              height={500}
              className="rounded-3xl object-cover shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-4 border border-[#E2E8F0] z-20">
              <p className="text-xs text-[#8A94A6]">Based in</p>
              <p className="text-lg font-semibold text-[#0D1B3E]">🇬🇧 London, UK</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#F7F9FF]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">Journey</p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E]">How we got here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-[#E2E8F0] -translate-x-1/2" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className={`relative flex gap-6 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className={`hidden sm:block sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 text-right' : 'sm:pl-12'}`}>
                    <div className={`inline-block bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm ${i % 2 === 0 ? '' : ''}`}>
                      <p className="text-[#0067F5] text-xs font-semibold uppercase tracking-widest mb-1">{m.year}</p>
                      <p className="font-semibold text-[#0D1B3E] text-lg mb-2">{m.title}</p>
                      <p className="text-[#8A94A6] text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0067F5] border-4 border-white shadow-sm top-6" />
                  <div className="sm:hidden pl-12">
                    <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0]">
                      <p className="text-[#0067F5] text-xs font-semibold uppercase tracking-widest mb-1">{m.year}</p>
                      <p className="font-semibold text-[#0D1B3E] mb-1">{m.title}</p>
                      <p className="text-[#8A94A6] text-sm">{m.desc}</p>
                    </div>
                  </div>
                  <div className={`hidden sm:block sm:w-1/2 ${i % 2 === 0 ? 'sm:pl-12' : 'sm:pr-12 text-right'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">What we believe</p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight">Our values</h2>
            <p className="text-[#8A94A6] text-lg mt-4 max-w-xl mx-auto">
              These aren&apos;t words on a wall — they&apos;re the principles every product decision is tested against.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-3xl p-7 border border-[#E2E8F0] hover:border-[#0067F5] hover:shadow-md transition-all">
                <div className={`w-14 h-14 ${v.color} rounded-2xl flex items-center justify-center text-3xl mb-5`}>
                  {v.icon}
                </div>
                <h3 className="font-semibold text-[#0D1B3E] text-lg mb-3">{v.title}</h3>
                <p className="text-[#8A94A6] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F7F9FF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">The team</p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E]">People behind CrossPay</h2>
            <p className="text-[#8A94A6] text-lg mt-4 max-w-xl mx-auto">
              We&apos;re a team of immigrants, engineers, and finance people who&apos;ve all personally used (and suffered through) international money transfers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white rounded-3xl p-6 border border-[#E2E8F0] text-center hover:shadow-md transition-all group">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <Image
                    src={`https://picsum.photos/seed/${member.seed}/200/200`}
                    alt={member.name}
                    fill
                    className="rounded-full object-cover border-4 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="font-semibold text-[#0D1B3E]">{member.name} {member.flag}</p>
                <p className="text-sm text-[#8A94A6] mt-1">{member.role}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#8A94A6] mt-8">
            And 12 more people across engineering, operations, and customer support.
          </p>
        </div>
      </section>

      {/* ── CULTURE STRIP ─────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#8A94A6] text-sm font-semibold uppercase tracking-widest text-center mb-8">Life at CrossPay</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { src: '/london.jpg',   caption: 'Our London HQ' },
              { src: '/lagos.jpg',    caption: 'Lagos community' },
              { src: '/ghana.jpg',    caption: 'Accra corridor' },
              { src: '/kenya.jpg',    caption: 'Nairobi corridor' },
            ].map((img) => (
              <div key={img.src} className="relative rounded-2xl overflow-hidden aspect-square group">
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 text-white text-sm font-semibold">{img.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#0D1B3E] relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#0067F5]/20 blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#0067F5]/15 blur-3xl -translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
          <h2 className="text-4xl sm:text-5xl font-semibold text-white leading-tight">
            Ready to send smarter?
          </h2>
          <p className="text-white/60 text-lg">
            Join thousands of people who have already switched to CrossPay. Free to sign up, no minimum balance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <button className="bg-[#0067F5] text-white font-semibold px-10 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-900/50 active:scale-95">
                Get started for free ↗
              </button>
            </Link>
            <Link href="/help">
              <button className="border border-white/20 text-white font-semibold px-10 py-4 rounded-2xl hover:bg-white/10 transition-all">
                Talk to us first
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="bg-white border-t border-[#E2E8F0] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#8A94A6]">© {new Date().getFullYear()} CrossPay. All rights reserved. Demo portfolio project.</p>
          <div className="flex gap-5 text-xs text-[#8A94A6]">
            <Link href="/coming-soon" className="hover:text-[#0067F5] transition-colors">Privacy</Link>
            <Link href="/coming-soon" className="hover:text-[#0067F5] transition-colors">Terms</Link>
            <Link href="/help" className="hover:text-[#0067F5] transition-colors">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
