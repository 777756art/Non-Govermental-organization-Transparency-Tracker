import React, { useState } from 'react';
import { Heart, Mail, Lock, Eye, EyeOff, ArrowRight, Loader } from 'lucide-react';

interface SignInProps {
  onSignIn: (user: any, role: string) => void;
}

type SignInRole = 'donor' | 'ngo' | 'admin' | null;
type AuthStep = 'role-select' | 'login' | 'register' | 'verify-otp' | 'reset-password';

export default function SignIn({ onSignIn }: SignInProps) {
  const [step, setStep] = useState<AuthStep>('role-select');
  const [selectedRole, setSelectedRole] = useState<SignInRole>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleRoleSelect = (role: SignInRole) => {
    setSelectedRole(role);
    setStep('login');
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const userData = {
      id: `user_${Date.now()}`,
      name: fullName || email.split('@')[0],
      email,
      role: selectedRole === 'donor' ? 'donor' : selectedRole === 'ngo' ? 'ngo_manager' : 'admin',
      totalDonated: 45000,
      level: 'Gold Impact Leader',
      badges: ['Regular Donor', 'First Donation'],
      phone,
      organization
    };

    onSignIn(userData, userData.role);
    setIsLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Move to OTP verification
    setStep('verify-otp');
    setIsLoading(false);
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const userData = {
      id: `user_${Date.now()}`,
      name: fullName,
      email,
      role: selectedRole === 'donor' ? 'donor' : selectedRole === 'ngo' ? 'ngo_manager' : 'admin',
      totalDonated: 0,
      level: 'Bronze Supporter',
      badges: [],
      phone,
      organization
    };

    onSignIn(userData, userData.role);
    setIsLoading(false);
  };

  // Role Selection Screen
  if (step === 'role-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-2">NGO Impact Hub</h1>
            <p className="text-slate-400">Transparent Donor Intelligence Platform</p>
          </div>

          {/* Role Selection Cards */}
          <div className="space-y-3 mb-8">
            {/* Donor Role */}
            <button
              onClick={() => handleRoleSelect('donor')}
              className="w-full group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 hover:border-blue-400 transition-all hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-left">👤 Donor Account</h3>
                    <p className="text-sm text-slate-300 text-left mt-1">Support causes that matter</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 transition"></div>
            </button>

            {/* NGO Role */}
            <button
              onClick={() => handleRoleSelect('ngo')}
              className="w-full group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 hover:border-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-500/20"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-left">📊 NGO Manager</h3>
                    <p className="text-sm text-slate-300 text-left mt-1">Manage projects & funds</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/5 transition"></div>
            </button>

            {/* Admin Role */}
            <button
              onClick={() => handleRoleSelect('admin')}
              className="w-full group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 hover:border-purple-400 transition-all hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-left">🔐 Super Admin</h3>
                    <p className="text-sm text-slate-300 text-left mt-1">Platform oversight & compliance</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/5 group-hover:to-pink-500/5 transition"></div>
            </button>
          </div>

          {/* Demo Accounts */}
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <p className="text-xs text-slate-400 mb-3">⚡ Quick Demo Access</p>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setEmail('donor@demo.com');
                  setPassword('demo123');
                  setFullName('Arjun Kumar');
                  setSelectedRole('donor');
                  setStep('login');
                }}
                className="w-full text-sm py-2 px-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
              >
                👤 Demo Donor
              </button>
              <button
                onClick={() => {
                  setEmail('ngo@demo.com');
                  setPassword('demo123');
                  setFullName('Priya Sharma');
                  setSelectedRole('ngo');
                  setStep('login');
                }}
                className="w-full text-sm py-2 px-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
              >
                📊 Demo NGO Manager
              </button>
              <button
                onClick={() => {
                  setEmail('admin@demo.com');
                  setPassword('demo123');
                  setFullName('Rajesh Admin');
                  setSelectedRole('admin');
                  setStep('login');
                }}
                className="w-full text-sm py-2 px-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
              >
                🔐 Demo Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Login Screen
  if (step === 'login') {
    const roleConfig = {
      donor: {
        title: '👤 Donor Sign In',
        subtitle: 'Continue supporting social impact',
        color: 'blue',
        gradient: 'from-blue-600/20 to-cyan-600/20',
        border: 'border-blue-500/30'
      },
      ngo: {
        title: '📊 NGO Manager Sign In',
        subtitle: 'Manage your projects & funds',
        color: 'emerald',
        gradient: 'from-emerald-600/20 to-teal-600/20',
        border: 'border-emerald-500/30'
      },
      admin: {
        title: '🔐 Super Admin Sign In',
        subtitle: 'Platform oversight & security',
        color: 'purple',
        gradient: 'from-purple-600/20 to-pink-600/20',
        border: 'border-purple-500/30'
      }
    };

    const config = selectedRole && roleConfig[selectedRole];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => setStep('role-select')}
            className="mb-6 text-slate-400 hover:text-slate-300 transition flex items-center gap-2"
          >
            ← Back
          </button>

          {/* Form Container */}
          <div className={`bg-gradient-to-br ${config?.gradient} border ${config?.border} rounded-2xl p-8`}>
            <h2 className="text-2xl font-bold mb-2">{config?.title}</h2>
            <p className="text-slate-300 mb-6">{config?.subtitle}</p>

            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-700 border border-slate-600 cursor-pointer"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => setStep('reset-password')}
                  className="text-emerald-400 hover:text-emerald-300 transition"
                >
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading || !email || !password}
                className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-slate-600 disabled:to-slate-600 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Sign Up Link */}
            <p className="text-center text-slate-400 mt-4">
              Don't have an account?{' '}
              <button
                onClick={() => {
                  setStep('register');
                }}
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Register Screen
  if (step === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => setStep('login')}
            className="mb-6 text-slate-400 hover:text-slate-300 transition flex items-center gap-2"
          >
            ← Back
          </button>

          {/* Register Container */}
          <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-2">Create Account</h2>
            <p className="text-slate-300 mb-6">Join NGO Impact Hub today</p>

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              {/* Organization (if NGO) */}
              {selectedRole === 'ngo' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Organization Name</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Your NGO name"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              )}

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded bg-slate-700 border border-slate-600 mt-0.5"
                />
                <span className="text-slate-300">
                  I agree to the Terms of Service and Privacy Policy
                </span>
              </label>

              {/* Register Button */}
              <button
                type="submit"
                disabled={isLoading || !fullName || !email || !phone || !password}
                className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-slate-600 disabled:to-slate-600 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-slate-400 text-sm mt-4">
              Already have an account?{' '}
              <button
                onClick={() => setStep('login')}
                className="text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // OTP Verification Screen
  if (step === 'verify-otp') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => setStep('register')}
            className="mb-6 text-slate-400 hover:text-slate-300 transition flex items-center gap-2"
          >
            ← Back
          </button>

          {/* OTP Container */}
          <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-2">Verify Email</h2>
            <p className="text-slate-300 mb-6">Enter the 6-digit code sent to {email}</p>

            <form onSubmit={handleOtpVerify} className="space-y-4">
              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium mb-2">Verification Code</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  className="w-full px-4 py-3 text-center text-2xl tracking-widest bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition font-mono"
                />
                <p className="text-xs text-slate-400 mt-2">Didn't receive code? <button type="button" className="text-emerald-400 hover:text-emerald-300">Resend</button></p>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-slate-600 disabled:to-slate-600 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify & Continue
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Password Reset Screen
  if (step === 'reset-password') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => setStep('login')}
            className="mb-6 text-slate-400 hover:text-slate-300 transition flex items-center gap-2"
          >
            ← Back
          </button>

          {/* Reset Container */}
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-2">Reset Password</h2>
            <p className="text-slate-300 mb-6">Enter your email to receive reset instructions</p>

            <form onSubmit={(e) => { e.preventDefault(); setStep('login'); }} className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !email}
                className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-slate-600 disabled:to-slate-600 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
