'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import FloatingInput from '@/components/auth/FloatingInput';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try { await login(email, password); }
    catch { setError('Incorrect email or password. Please try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen flex">

      {/* LEFT PANEL — dark navy with decorative elements */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#1B2559] flex-col justify-end p-10 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#0067F5]/20" />
        <div className="absolute -bottom-32 -right-16 w-96 h-96 rounded-full bg-[#0067F5]/15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-[#0067F5]/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-[#0067F5]/10" />
        <div className="absolute top-20 right-16 w-3 h-3 rounded-full bg-[#0067F5]" />
        <div className="absolute bottom-40 left-12 w-2 h-2 rounded-full bg-[#0067F5]/60" />

        <div className="relative z-10 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Countries', value: '3+' },
              { label: 'Avg. delivery', value: '< 1 min' },
              { label: 'Transfer fee', value: '1.5%' },
              { label: 'Trusted users', value: '10k+' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-[#0067F5] text-2xl font-bold">{s.value}</p>
                <p className="text-white/50 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-white text-2xl font-semibold leading-snug">Watch your money<br />move further.</p>
            <p className="text-white/40 text-sm mt-2">Fast, low-cost transfers from the UK to Africa.</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — white form */}
      <div className="flex-1 flex flex-col justify-between bg-white px-8 sm:px-16 py-10">

        <div className="mb-8">
          <Link href="/"><Logo size={32} /></Link>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-[400px] space-y-6">
            <div>
              <h1 className="text-3xl font-semibold text-[#1B2559] mb-1">Jump right in</h1>
              <p className="text-[#8A94A6] text-sm">
                New user?{' '}
                <Link href="/register" className="text-[#0067F5] font-semibold hover:underline">Create account</Link>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 border border-[#D8DCE8] rounded-lg py-3 text-sm font-medium text-[#1B2559] hover:bg-[#F7F8FC] transition-colors">
                <svg width="16" height="16" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/><path d="M3.964 10.707A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 border border-[#D8DCE8] rounded-lg py-3 text-sm font-medium text-[#1B2559] hover:bg-[#F7F8FC] transition-colors">
                <svg width="14" height="16" viewBox="0 0 814 1000" fill="currentColor"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-43.1-152.1-104.9C158.6 829 96 755.3 67.1 647c-13.8-48.5-21.1-98.7-21.1-148.5 0-181.3 117.5-277.4 233.6-277.4 61.7 0 114.8 42.5 154.2 42.5 37.6 0 97.4-43.8 166-43.8 26.7 0 108.2 2.4 166 99.3zm-142.6-238c31.4-35.4 54.2-84.3 54.2-133.2 0-6.4-.6-12.9-1.9-18.1-51.2 1.9-111.9 33.7-149.7 75.4-27.9 30.5-54.2 79.4-54.2 129.4 0 7.1 1.3 14.2 1.9 16.5 3.2.6 8.4 1.3 13.6 1.3 46.2 0 103.7-30.5 136.1-71.3z"/></svg>
                Apple
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-[#E8ECF4]" />
              <span className="text-xs text-[#8A94A6]">or</span>
              <div className="flex-1 h-px bg-[#E8ECF4]" />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-[#DC2626] text-sm bg-red-50 rounded-lg px-3 py-2">
                <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" />{error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <FloatingInput label="Email Address" type="email" value={email}
                onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              <FloatingInput label="Password" type={showPassword ? 'text' : 'password'} value={password}
                onChange={(e) => setPassword(e.target.value)} autoComplete="current-password"
                rightElement={
                  <button type="button" onClick={() => setShowPassword(s => !s)} className="text-[#8A94A6] hover:text-[#1B2559]">
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
              />
              <div className="text-right">
                <span className="text-sm text-[#0067F5] font-semibold cursor-pointer hover:underline">Forgot password?</span>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-[#0067F5] text-white rounded-lg py-3.5 font-semibold text-sm hover:bg-[#0055D4] disabled:opacity-60 transition-colors">
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#8A94A6] pt-6">
          <p>Trouble signing in? <span className="text-[#0067F5] font-semibold cursor-pointer hover:underline">Chat with us</span></p>
          <div className="flex gap-3">
            <span className="hover:text-[#1B2559] cursor-pointer">Privacy</span>
            <span>|</span>
            <span className="hover:text-[#1B2559] cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
