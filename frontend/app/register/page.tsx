'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import FloatingInput from '@/components/auth/FloatingInput';

function IsometricIllustration() {
  return (
    <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm">
      <g opacity="0.25">
        {[0,1,2,3,4,5].map(i => [0,1,2,3,4].map(j => (
          <rect key={`${i}-${j}`} x={80 + i*38 - j*19} y={60 + j*22 + i*11} width="38" height="22"
            fill="none" stroke="#D8DCE8" strokeWidth="1" transform={`skewY(-${Math.atan(0.5) * 180 / Math.PI})`}/>
        )))}
      </g>
      <rect x="120" y="100" width="36" height="60" rx="2" fill="#EEF1F8" stroke="#D8DCE8" strokeWidth="1.5"/>
      <rect x="126" y="108" width="8" height="8" rx="1" fill="#0067F5" opacity="0.5"/>
      <rect x="140" y="108" width="8" height="8" rx="1" fill="#0067F5" opacity="0.5"/>
      <rect x="126" y="122" width="8" height="8" rx="1" fill="#0067F5" opacity="0.3"/>
      <rect x="140" y="122" width="8" height="8" rx="1" fill="#0067F5" opacity="0.3"/>
      <rect x="170" y="80" width="42" height="80" rx="2" fill="#EEF1F8" stroke="#D8DCE8" strokeWidth="1.5"/>
      <rect x="177" y="90" width="8" height="8" rx="1" fill="#0067F5" opacity="0.5"/>
      <rect x="191" y="90" width="8" height="8" rx="1" fill="#0067F5" opacity="0.5"/>
      <rect x="177" y="105" width="8" height="8" rx="1" fill="#0067F5" opacity="0.35"/>
      <rect x="191" y="105" width="8" height="8" rx="1" fill="#0067F5" opacity="0.35"/>
      <rect x="226" y="110" width="32" height="50" rx="2" fill="#EEF1F8" stroke="#D8DCE8" strokeWidth="1.5"/>
      <rect x="232" y="118" width="7" height="7" rx="1" fill="#0067F5" opacity="0.4"/>
      <rect x="244" y="118" width="7" height="7" rx="1" fill="#0067F5" opacity="0.4"/>
      <polygon points="148,170 158,140 168,170" fill="#6EE7B7" opacity="0.9"/>
      <rect x="154" y="170" width="8" height="10" rx="1" fill="#A16207" opacity="0.5"/>
      <polygon points="240,180 252,148 264,180" fill="#34D399" opacity="0.9"/>
      <rect x="247" y="180" width="10" height="12" rx="1" fill="#A16207" opacity="0.5"/>
      <polygon points="100,185 109,160 118,185" fill="#6EE7B7" opacity="0.7"/>
      <rect x="96" y="140" width="16" height="16" rx="3" fill="#93C5FD" opacity="0.7"/>
      <circle cx="290" cy="180" r="10" fill="#FCD34D" opacity="0.7"/>
      <path d="M80 195 Q200 185 330 200" stroke="#D8DCE8" strokeWidth="8" strokeLinecap="round"/>
      <path d="M80 195 Q200 185 330 200" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="6,8"/>
    </svg>
  );
}

export default function RegisterPage() {
  const { register } = useAuth();
  const [step, setStep] = useState<'email' | 'details'>('email');
  const [email, setEmail] = useState('');
  const [form, setForm] = useState({ firstName: '', lastName: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 8) { setError('Password must be at least 8 characters'); return; }
    setError('');
    setLoading(true);
    try { await register({ email, ...form }); }
    catch { setError('Could not create account. Please try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen flex">

      {/* LEFT PANEL — white form */}
      <div className="flex-1 flex flex-col justify-between bg-white px-8 sm:px-16 py-10">

        <div>
          <Link href="/"><Logo size={32} /></Link>
        </div>

        <div className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-[420px] space-y-5">
            <div>
              <h1 className="text-4xl font-bold text-[#1B2559] leading-tight mb-2">
                Start your<br />transfer journey
              </h1>
              <p className="text-[#8A94A6] text-sm">
                Got an account?{' '}
                <Link href="/login" className="text-[#0067F5] font-semibold hover:underline">Sign In</Link>
              </p>
            </div>

            {step === 'email' ? (
              <>
                <button className="flex items-center gap-2 border border-[#D8DCE8] rounded-lg py-3 px-4 text-sm font-medium text-[#1B2559] hover:bg-[#F7F8FC] transition-colors w-full">
                  <svg width="16" height="16" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/><path d="M3.964 10.707A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
                  Sign up with Google
                </button>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-[#E8ECF4]" /><span className="text-xs text-[#8A94A6]">or</span><div className="flex-1 h-px bg-[#E8ECF4]" />
                </div>
                {error && <div className="flex items-center gap-2 text-[#DC2626] text-sm bg-red-50 rounded-lg px-3 py-2"><span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0"/>{error}</div>}
                <form onSubmit={(e) => { e.preventDefault(); if (email) setStep('details'); }} className="space-y-3">
                  <FloatingInput label="Email Address" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                  <button type="submit" className="w-full bg-[#0067F5] text-white rounded-lg py-3.5 font-semibold text-sm hover:bg-[#0055D4] transition-colors">
                    Continue
                  </button>
                </form>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <FloatingInput label="First name" value={form.firstName} onChange={(e) => setForm(p => ({ ...p, firstName: e.target.value }))} />
                  <FloatingInput label="Last name" value={form.lastName} onChange={(e) => setForm(p => ({ ...p, lastName: e.target.value }))} />
                </div>
                <FloatingInput label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                <FloatingInput label="Password (min. 8 chars)" type="password" value={form.password}
                  onChange={(e) => setForm(p => ({ ...p, password: e.target.value }))} autoComplete="new-password" />
                {error && <div className="flex items-center gap-2 text-[#DC2626] text-sm bg-red-50 rounded-lg px-3 py-2"><span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0"/>{error}</div>}
                <button type="submit" disabled={loading}
                  className="w-full bg-[#0067F5] text-white rounded-lg py-3.5 font-semibold text-sm hover:bg-[#0055D4] disabled:opacity-60 transition-colors">
                  {loading ? 'Creating account…' : 'Create account'}
                </button>
                <button type="button" onClick={() => setStep('email')} className="w-full text-[#8A94A6] text-sm hover:text-[#1B2559]">← Back</button>
              </form>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#8A94A6]">
          <div className="flex items-center gap-2"><span>🔒</span><span>Secured end-to-end</span></div>
          <span className="hover:text-[#1B2559] cursor-pointer">Need Help?</span>
        </div>
      </div>

      {/* RIGHT PANEL — dark navy with illustration */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#1B2559] flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0067F5]/15" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#0067F5]/10" />
        <div className="absolute top-16 left-12 w-2 h-2 rounded-full bg-[#0067F5]" />
        <div className="absolute bottom-28 right-10 w-3 h-3 rounded-full bg-[#0067F5]/60" />

        <div className="relative z-10" />

        <div className="relative z-10 space-y-6">
          <div className="flex justify-center">
            <IsometricIllustration />
          </div>

          <div>
            <h2 className="text-white text-2xl font-bold leading-snug">Don&apos;t wait to start</h2>
            <p className="text-white/50 text-sm mt-2 leading-relaxed">
              Send money to loved ones across Africa in minutes.
              Competitive rates, zero hidden fees.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[#0067F5] font-semibold text-sm cursor-pointer hover:underline">
              <span className="text-yellow-400">✦</span> See how CrossPay works →
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-4">
            <p className="text-white text-sm leading-relaxed italic">&ldquo;CrossPay made sending money home so simple. The rate is always better than my bank.&rdquo;</p>
            <p className="text-white/40 text-xs mt-2">Adaeze O. / customer since &apos;24</p>
          </div>
        </div>
      </div>
    </div>
  );
}
