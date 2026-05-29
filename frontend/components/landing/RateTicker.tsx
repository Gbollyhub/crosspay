const TICKER_ITEMS = [
  '🇬🇧 GBP → 🇳🇬 NGN  1,980', '🇳🇬 NGN → 🇬🇧 GBP  0.0005',
  '⚡ Delivered in under 1 minute', '🇬🇧 GBP → 🇬🇭 GHS  18.50',
  '🇬🇭 GHS → 🇬🇧 GBP  0.054', '🔒 Bank-grade security',
  '🇬🇧 GBP → 🇰🇪 KES  168.00', '🇰🇪 KES → 🇬🇧 GBP  0.006',
  '💷 No hidden fees ever', '🔄 Send both ways',
  '🇬🇧 GBP → 🇳🇬 NGN  1,980', '🇳🇬 NGN → 🇬🇧 GBP  0.0005',
  '⚡ Delivered in under 1 minute', '🇬🇧 GBP → 🇬🇭 GHS  18.50',
  '🇬🇭 GHS → 🇬🇧 GBP  0.054', '🔒 Bank-grade security',
  '🇬🇧 GBP → 🇰🇪 KES  168.00', '🇰🇪 KES → 🇬🇧 GBP  0.006',
  '💷 No hidden fees ever', '🔄 Send both ways',
];

export default function RateTicker() {
  return (
    <section className="bg-[#0D1B3E] py-5 mt-20">
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="text-white/70 text-sm font-medium px-14 py-2 border-r border-white/10 inline-flex items-center gap-2 shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
