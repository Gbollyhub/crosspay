'use client';

import { useState, useEffect } from 'react';

const STEPS = [
  {
    n: '01', emoji: '📧',
    title: 'Create your free account',
    desc: 'Sign up in under two minutes with just your email address. No paperwork, no queues, no bank visits.',
    detail: 'We\'ll verify your email and you\'re ready to go.',
  },
  {
    n: '02', emoji: '💳',
    title: 'Add money to your wallet',
    desc: 'Top up your GBP wallet instantly using your debit card, processed securely through Stripe.',
    detail: 'Funds appear in your wallet within seconds.',
  },
  {
    n: '03', emoji: '🚀',
    title: 'Send to your loved ones',
    desc: 'Pick a recipient, confirm the live rate, and send. Funds typically arrive in under one minute.',
    detail: 'Both you and your recipient get instant notifications.',
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveStep(s => (s + 1) % STEPS.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-16 sm:py-28 px-4 sm:px-6 bg-[#F7F9FF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#0067F5] text-sm font-bold uppercase tracking-widest mb-3">Simple process</p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E]">How it works</h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 pb-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              onClick={() => setActiveStep(i)}
              className={`rounded-3xl p-8 cursor-pointer transition-all duration-300 ${
                activeStep === i
                  ? 'bg-[#0067F5] text-white shadow-2xl shadow-blue-200 -translate-y-2'
                  : 'bg-white border border-[#E2E8F0] hover:border-[#0067F5] hover:shadow-md hover:-translate-y-1'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 ${
                activeStep === i ? 'bg-white/20' : 'bg-[#EEF4FF]'
              }`}>
                {s.emoji}
              </div>
              <p className={`text-xs font-bold mb-2 ${activeStep === i ? 'text-white/60' : 'text-[#0067F5]'}`}>
                STEP {s.n}
              </p>
              <h3 className={`text-xl font-semibold mb-3 ${activeStep === i ? 'text-white' : 'text-[#0D1B3E]'}`}>
                {s.title}
              </h3>
              <p className={`leading-relaxed mb-4 ${activeStep === i ? 'text-white/80' : 'text-[#8A94A6]'}`}>
                {s.desc}
              </p>
              <p className={`text-sm font-semibold ${activeStep === i ? 'text-white/60' : 'text-[#0067F5]'}`}>
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
