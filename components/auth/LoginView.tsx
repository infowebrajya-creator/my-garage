'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Truck, CheckCircle2, Mail, Lock, Eye, EyeOff, ArrowRight, Shield, Clock, BarChart3, Car } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export function LoginView() {
  const router = useRouter();
  const { showToast } = useToast();

  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('aryan@webrajya.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('success', 'Welcome Back', 'Successfully signed into MyGarage Fleet Dashboard');
    router.push('/dashboard');
  };

  const handleGoogleLogin = () => {
    showToast('info', 'Google Single Sign-On', 'Redirecting via Google Enterprise OAuth...');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen w-screen flex bg-[#fafafa] text-[#171717] font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Left Panel - Product Showcase */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#141415] text-[#ededed] flex-col justify-between p-12 relative overflow-hidden">
        {/* Top Header Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <img
            src="/images/webrajya_logo_badge.png"
            alt="WebRajya My Garage Logo"
            className="w-11 h-11 object-contain shrink-0"
          />
          <div>
            <h1 className="font-semibold text-lg text-[#ededed]">
              WebRajya My Garage
            </h1>
            <p className="text-xs text-[#a1a1a6]">
              Vehicle, document &amp; fleet management
            </p>
          </div>
        </div>

        {/* Feature List */}
        <div className="relative z-10 max-w-lg space-y-6 my-auto py-8">
          <h2 className="text-3xl font-medium text-[#ededed] leading-tight">
            Manage fleet operations, RTO documents, and driver duties in one ledger.
          </h2>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3.5 bg-[#19191b] p-3.5 rounded-xl border border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-[#232325] flex items-center justify-center text-[#a1a1a6] shrink-0">
                <Car className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#ededed]">Manage vehicles</h4>
                <p className="text-xs text-[#a1a1a6]">Track trucks, buses, cars, and bikes with operational status</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-[#19191b] p-3.5 rounded-xl border border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-[#232325] flex items-center justify-center text-[#a1a1a6] shrink-0">
                <Shield className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#ededed]">Track documents and renewals</h4>
                <p className="text-xs text-[#a1a1a6]">Insurance, PUC, fitness certificates, and road tax alerts</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-[#19191b] p-3.5 rounded-xl border border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-[#232325] flex items-center justify-center text-[#a1a1a6] shrink-0">
                <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#ededed]">Monitor expenses and servicing</h4>
                <p className="text-xs text-[#a1a1a6]">Fuel logs, maintenance records, and garage invoices</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-[#19191b] p-3.5 rounded-xl border border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-[#232325] flex items-center justify-center text-[#a1a1a6] shrink-0">
                <Clock className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#ededed]">Automated expiry reminders</h4>
                <p className="text-xs text-[#a1a1a6]">Scheduled compliance checks and driver assignment workflows</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Commercial Fleet Showcase Image */}
        <div className="relative z-10 space-y-3 pt-6 border-t border-white/[0.08]">
          <div className="relative rounded-xl overflow-hidden h-36 border border-white/[0.08]">
            <img
              src="/images/fleet_hero_truck_bus.jpg"
              alt="Commercial Fleet Trucks and Buses"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141415] via-[#141415]/30 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-medium text-[#ededed] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} />
                RTO compliance and fleet ledger
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-12 lg:p-16 bg-white text-[#171717]">
        <div className="lg:hidden flex items-center gap-3 mb-6">
          <img
            src="/images/webrajya_logo_badge.png"
            alt="WebRajya My Garage Logo"
            className="w-10 h-10 object-contain shrink-0"
          />
          <div>
            <h1 className="font-semibold text-lg text-[#171717]">WebRajya My Garage</h1>
            <p className="text-xs text-[#737373]">
              Vehicle, documents &amp; reminders
            </p>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto space-y-6 my-auto">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-medium text-[#171717]">Sign in</h2>
            <p className="text-xs text-[#737373] mt-1">Sign in to your MyGarage account</p>
          </div>

          {/* Tab Switcher: Email vs Phone */}
          <div className="flex rounded-lg bg-[#f4f4f5] p-1 border border-black/[0.08]">
            <button
              type="button"
              onClick={() => setAuthMethod('email')}
              className={`flex-1 h-8 text-xs font-medium rounded-md transition-colors ${
                authMethod === 'email'
                  ? 'bg-white text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                  : 'text-[#525252] hover:text-[#171717]'
              }`}
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => setAuthMethod('phone')}
              className={`flex-1 h-8 text-xs font-medium rounded-md transition-colors ${
                authMethod === 'phone'
                  ? 'bg-white text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                  : 'text-[#525252] hover:text-[#171717]'
              }`}
            >
              Phone
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authMethod === 'email' ? (
              <div>
                <label className="block text-xs font-medium text-[#525252] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 pl-9 pr-4 rounded-lg border border-black/[0.12] text-sm text-[#171717] placeholder-[#737373] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors bg-white"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-[#525252] mb-1.5">
                  Phone number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-lg border border-black/[0.12] text-sm text-[#171717] placeholder-[#737373] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors bg-white"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-[#525252]">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-medium text-[#2563EB] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 pl-9 pr-10 rounded-lg border border-black/[0.12] text-sm text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#171717]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={1.5} /> : <Eye className="w-4 h-4" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2563EB] border-black/[0.2] focus:ring-[#2563EB]"
                />
                <span className="text-xs text-[#525252]">Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              Sign in <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-black/[0.08]" />
            </div>
            <span className="relative px-3 bg-white text-xs text-[#737373]">
              or continue with
            </span>
          </div>

          {/* Google SSO Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full h-10 px-4 rounded-lg border border-black/[0.12] bg-white hover:bg-[#f4f4f5] text-[#171717] font-medium text-xs transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            Sign in with Google
          </button>

          <div className="text-center pt-4 text-xs font-semibold text-slate-500">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="font-bold text-blue-600 hover:underline">
              Register your business
            </Link>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 mt-8">
          &copy; {new Date().getFullYear()} MyGarage Fleet Management. All rights reserved.
        </div>
      </div>
    </div>
  );
}
