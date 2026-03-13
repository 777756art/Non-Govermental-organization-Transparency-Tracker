import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Heart, BarChart3, Shield } from 'lucide-react';

interface SignInPageProps {
  onSignIn: (role: string) => void;
}

export default function SignInPage({ onSignIn }: SignInPageProps) {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [authStep, setAuthStep] = useState<'role-select' | 'login' | 'register' | 'otp'>('role-select');
  const [otp, setOtp] = useState('');

  const roles = [
    {
      id: 'donor',
      title: 'Donor Account',
      subtitle: 'Support causes that matter',
      icon: Heart,
      color: 'from-pink-500 to-red-500',
      description: 'Track donations, support projects, make impact'
    },
    {
      id: 'ngo',
      title: 'NGO Manager',
      subtitle: 'Manage projects & funds',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500',
      description: 'Manage campaigns, track funds, report impact'
    },
    {
      id: 'admin',
      title: 'Super Admin',
      subtitle: 'Platform oversight & compliance',
      icon: Shield,
      color: 'from-purple-500 to-indigo-500',
      description: 'Monitor platform, manage users, compliance reports'
    }
  ];

  const demoAccounts: Record<string, { email: string; password: string }> = {
    donor: { email: 'donor@demo.com', password: 'demo123' },
    ngo: { email: 'ngo@demo.com', password: 'demo123' },
    admin: { email: 'admin@demo.com', password: 'demo123' }
  };

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    const demo = demoAccounts[roleId as keyof typeof demoAccounts];
    setEmail(demo.email);
    setPassword(demo.password);
    setAuthStep('login');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setAuthStep('otp');
    setLoading(false);
  };

  const handleOtpVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (selectedRole) {
      onSignIn(selectedRole);
      navigate('/dashboard');
    }
    setLoading(false);
  };

  const handleBackToRole = () => {
    setAuthStep('role-select');
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setOtp('');
  };

  if (authStep === 'role-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        {/* Animated background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        <div className="relative w-full max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">NGO Impact Hub</h1>
            </div>
            <p className="text-slate-400 text-lg">Welcome back! Select your account type to continue</p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className="group relative p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 cursor-pointer transform hover:scale-105"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1">{role.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">{role.subtitle}</p>
                    <p className="text-slate-500 text-xs mb-6">{role.description}</p>
                    
                    <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                      Sign In <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="text-center text-slate-400 text-sm">
            <p>Don't have an account? <a href="#" className="text-emerald-400 hover:text-emerald-300 font-semibold">Register here</a></p>
          </div>
        </div>
      </div>
    );
  }

  if (authStep === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        {/* Animated background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        <div className="relative w-full max-w-md">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleBackToRole}
              className="text-slate-400 hover:text-slate-300 text-sm mb-4 flex items-center gap-2"
            >
              ← Back to Role Selection
            </button>
            <div className="inline-flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">NGO Impact Hub</h1>
            </div>
            <p className="text-slate-400 text-sm">Sign in to your {selectedRole} account</p>
          </div>

          {/* Login Card */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-xl">
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-500 hover:text-slate-300 transition-colors"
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
                    className="w-4 h-4 bg-slate-700 border border-slate-600 rounded cursor-pointer accent-emerald-500"
                  />
                  <span className="text-slate-400">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Register Link */}
              <p className="text-center text-slate-400 text-sm">
                Don't have an account? <a href="#" className="text-emerald-400 hover:text-emerald-300 font-semibold">Create one</a>
              </p>
            </form>
          </div>

          {/* Divider */}
          <div className="mt-8 p-4 bg-slate-800/30 border border-slate-700 rounded-lg">
            <p className="text-slate-400 text-xs text-center">
              Demo Account Pre-filled • Use these credentials for testing
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (authStep === 'otp') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        {/* Animated background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        <div className="relative w-full max-w-md">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Verify Your Email</h1>
            <p className="text-slate-400 text-sm">Enter the 6-digit code sent to {email}</p>
          </div>

          {/* OTP Card */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-xl">
            <form onSubmit={handleOtpVerification} className="space-y-6">
              {/* OTP Input */}
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-4 text-center">Enter Code</label>
                <div className="flex gap-2 justify-center mb-4">
                  {Array(6).fill(null).map((_, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={otp[i] || ''}
                      onChange={(e) => {
                        const newOtp = otp.split('');
                        newOtp[i] = e.target.value;
                        setOtp(newOtp.join(''));
                      }}
                      className="w-12 h-12 bg-slate-700/50 border border-slate-600 rounded-lg text-center text-white font-bold text-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                      placeholder="0"
                    />
                  ))}
                </div>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify Code <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Resend Code */}
              <p className="text-center text-slate-400 text-sm">
                Didn't receive code? <a href="#" className="text-emerald-400 hover:text-emerald-300 font-semibold">Resend</a>
              </p>
            </form>
          </div>

          {/* Back Button */}
          <button
            onClick={handleBackToRole}
            className="w-full mt-6 text-slate-400 hover:text-slate-300 text-sm font-semibold transition-colors"
          >
            ← Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return null;
}
