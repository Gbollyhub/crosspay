import Image from 'next/image';

const TESTIMONIALS = [
  {
    name: 'Adaeze Okafor',
    role: 'Customer since 2024',
    quote: '"CrossPay made sending money to my mum in Lagos so much easier. The rate is always better than my bank and it\'s there in minutes."',
    flag: '🇳🇬',
    bg: 'from-blue-50 to-indigo-50',
    photo: 'https://picsum.photos/seed/adaeze-woman/200/200',
  },
  {
    name: 'Kwame Asante',
    role: 'Customer since 2024',
    quote: '"I\'ve tried a few apps but CrossPay is the cleanest. Simple, fast, and the fees are transparent. I switched from my bank immediately."',
    flag: '🇬🇭',
    bg: 'from-green-50 to-emerald-50',
    photo: 'https://picsum.photos/seed/kwame-man/200/200',
  },
  {
    name: 'Fatima Bello',
    role: 'Customer since 2025',
    quote: '"My family in Nairobi receives the money within minutes. I\'ve recommended it to everyone in my community."',
    flag: '🇰🇪',
    bg: 'from-purple-50 to-pink-50',
    photo: 'https://picsum.photos/seed/fatima-lady/200/200',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-28 px-4 sm:px-6 bg-[#F7F9FF]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8 mb-14">
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight lg:w-1/2">
            Thousands of customers<br />
            can&apos;t be wrong
          </h2>
          <p className="text-[#8A94A6] text-lg leading-relaxed lg:w-1/2">
            Your goals are personal. That&apos;s why thousands of people in the UK
            trust CrossPay to help them send money home, their way.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`rounded-3xl p-7 bg-gradient-to-br ${t.bg} hover-lift border border-white animate-slide-up`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <Image
                  src={t.photo}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover w-12 h-12 border-2 border-white shadow-sm"
                />
                <div>
                  <p className="font-bold text-[#0D1B3E]">{t.name} {t.flag}</p>
                  <p className="text-xs text-[#8A94A6]">{t.role}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {'★★★★★'.split('').map((s, j) => <span key={j} className="text-yellow-400">{s}</span>)}
              </div>
              <p className="text-[#0D1B3E] leading-relaxed font-medium">{t.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
