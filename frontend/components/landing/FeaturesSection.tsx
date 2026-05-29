const FEATURES = [
  {
    icon: '💸',
    color: 'bg-blue-50',
    title: 'Save on fees',
    desc: 'Send more money to anyone at a low cost. No hidden charges — see exactly what you pay before you send. We\'re up to 60% cheaper than traditional banks.',
  },
  {
    icon: '⚡',
    color: 'bg-yellow-50',
    title: 'Delivered in minutes',
    desc: 'Enjoy quick transfers usually delivered in minutes. Your loved ones don\'t wait days for their money. Get notified the moment it arrives.',
  },
  {
    icon: '🌍',
    color: 'bg-green-50',
    title: 'Options at your fingertips',
    desc: 'Choose how your recipient gets paid — direct to bank accounts, mobile money. We support all major banks across Nigeria, Ghana, and Kenya.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#0067F5] text-sm font-bold uppercase tracking-widest mb-3">Why CrossPay</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight">
            Move Your Money<br />Globally
          </h2>
          <p className="text-[#8A94A6] text-lg mt-4 max-w-xl mx-auto">
            Send money directly to loved ones. Open multicurrency wallets and convert at great value.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={f.title}
              className="hover-lift rounded-3xl p-8 border border-[#E2E8F0] cursor-pointer animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center text-3xl mb-6`}>
                {f.icon}
              </div>
              <h3 className="font-semibold text-[#0D1B3E] text-xl mb-3">{f.title}</h3>
              <p className="text-[#8A94A6] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
