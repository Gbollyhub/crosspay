'use client';

import { useState, useEffect, useRef } from 'react';

function useCounter(target: number, duration = 2000, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setVal(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [start, target, duration]);
  return val;
}

export default function StatsSection() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const users     = useCounter(10000, 2000, started);
  const transfers = useCounter(50000, 2200, started);
  const countries = useCounter(3, 1000, started);
  const saved     = useCounter(98, 1800, started);

  return (
    <section className="py-16 sm:py-28 px-4 sm:px-6 bg-[#F7F9FF]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl sm:text-4xl font-semibold text-[#0D1B3E] mb-12">
          Trusted by thousands,<br />
          built for millions.
        </h2>
        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: users.toLocaleString() + '+', label: 'Customers', icon: '👥' },
            { value: transfers.toLocaleString() + '+', label: 'Transfers sent', icon: '💸' },
            { value: countries + '+', label: 'Corridors', icon: '🌍' },
            { value: saved + '%', label: 'Save vs bank', icon: '💰' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl mb-1">{s.icon}</div>
              <p className="text-4xl font-black text-[#0067F5]">{s.value}</p>
              <p className="text-sm text-[#8A94A6] mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
