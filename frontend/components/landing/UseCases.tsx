const USE_CASES = [
  '"Send school fees home"',
  '"Support family monthly"',
  '"Pay zero transfer fees"',
  '"Track every transfer live"',
  '"Convert at the best rate"',
  '"Send in under a minute"',
  '"Save 60% vs your bank"',
  '"Send to any bank account"',
];

const PALETTE = [
  { bg: 'bg-[#EEF4FF] border-[#C7DCFF]', text: 'text-[#0067F5]' },
  { bg: 'bg-[#F0FDF4] border-[#BBF7D0]', text: 'text-[#059669]' },
  { bg: 'bg-[#FDF4FF] border-[#E9D5FF]', text: 'text-[#7C3AED]' },
  { bg: 'bg-[#FFFBEB] border-[#FDE68A]', text: 'text-[#D97706]' },
];

export default function UseCases() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#0D1B3E] text-center">
          You name it, we&apos;ve<br />figured it out.
        </h2>
      </div>
      <div className="relative" style={{ overflowX: 'hidden' }}>
        <div className="flex gap-5 animate-scroll-x py-4" style={{ width: 'max-content' }}>
          {[...USE_CASES, ...USE_CASES].map((uc, i) => {
            const p = PALETTE[i % PALETTE.length];
            return (
              <div key={i} className={`shrink-0 rounded-3xl p-8 w-64 border ${p.bg}`}>
                <p className={`text-4xl font-black leading-none mb-4 ${p.text}`}>&ldquo;</p>
                <p className={`text-lg font-bold leading-snug ${p.text}`}>{uc.replace(/"/g, '')}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
