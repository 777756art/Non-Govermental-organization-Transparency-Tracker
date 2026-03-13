import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Building2, Shield, ArrowRight, Mail, Lock, Eye, EyeOff, Phone } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface ModernSignInProps {
  onLogin: (role: 'donor' | 'ngo' | 'admin', email: string, phone?: string) => void;
}

type SignInStep = 'role-select' | 'login';
type UserRole = 'donor' | 'ngo' | 'admin' | null;

const ModernSignIn: React.FC<ModernSignInProps> = ({ onLogin }) => {
  const [step, setStep] = useState<SignInStep>('role-select');
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = [
    {
      id: 'donor',
      name: 'Donor',
      title: 'Support Causes You Care About',
      icon: Heart,
      description: 'Track your donations, see real impact, and connect with projects',
      gradient: 'from-rose-500 to-pink-600',
      color: 'rose',
      demo: 'donor@demo.com'
    },
    {
      id: 'ngo',
      name: 'NGO Manager',
      title: 'Manage Projects & Impact',
      icon: Building2,
      description: 'Create campaigns, manage funds, and showcase your work',
      gradient: 'from-emerald-500 to-green-600',
      color: 'emerald',
      demo: 'ngo@demo.com'
    },
    {
      id: 'admin',
      name: 'Super Admin',
      title: 'Platform Oversight',
      icon: Shield,
      description: 'Monitor compliance, manage users, and ensure transparency',
      gradient: 'from-blue-500 to-cyan-600',
      color: 'blue',
      demo: 'admin@demo.com'
    }
  ];

  const handleRoleSelect = (roleId: UserRole) => {
    setSelectedRole(roleId);
    const selectedRoleData = roles.find(r => r.id === roleId);
    if (selectedRoleData) {
      setEmail(selectedRoleData.demo);
      setPassword('demo123');
    }
    setStep('login');
  };

  const handleLogin = async () => {
    if (!email || !password || !selectedRole) {
      toast.error('Please fill in all fields');
      return;
    }
    // Validate phone for donors
    if (selectedRole === 'donor') {
      const digits = phone.replace(/\D/g, '');
      if (!phone) {
        toast.error('Please enter your registered mobile number');
        return;
      }
      if (digits.length < 10) {
        toast.error('Enter a valid 10-digit mobile number');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(selectedRole, email, phone || undefined);
      toast.success(`Welcome back, ${selectedRole}!`);
    }, 1200);
  };

  const handleBackToRoles = () => {
    setStep('role-select');
    setEmail('');
    setPassword('');
    setPhone('');
    setShowPassword(false);
  };

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute w-96 h-96 bg-rose-500/20 rounded-full blur-3xl"
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            style={{ top: '-10%', left: '-5%' }}
          />
          <motion.div
            className="absolute w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
            animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, delay: 5 }}
            style={{ top: '30%', right: '-5%' }}
          />
          <motion.div
            className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 100, 0] }}
            transition={{ duration: 20, repeat: Infinity, delay: 10 }}
            style={{ bottom: '-10%', left: '20%' }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
          {/* Logo & Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 via-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">Impact Hub</h1>
            <p className="text-slate-400 text-lg">Transparent NGO Impact & Donor Intelligence</p>
          </motion.div>

          {/* Main Content */}
          {step === 'role-select' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-5xl"
            >
              <p className="text-center text-slate-300 mb-8 text-lg font-medium">
                Choose your role to continue
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {roles.map((role, idx) => {
                  const Icon = role.icon;
                  return (
                    <motion.button
                      key={role.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ y: -8 }}
                      onClick={() => handleRoleSelect(role.id as UserRole)}
                      className="group relative p-8 rounded-2xl bg-slate-800/50 backdrop-blur border border-slate-700/50 hover:border-slate-600 transition-all cursor-pointer"
                    >
                      {/* Gradient Border Animation */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />

                      {/* Icon */}
                      <div className={`w-16 h-16 bg-gradient-to-br ${role.gradient} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Text */}
                      <h3 className="text-2xl font-bold text-white mb-2">{role.name}</h3>
                      <p className="text-slate-400 text-sm mb-4">{role.description}</p>

                      {/* Demo Account Badge */}
                      <div className="inline-block px-3 py-1 bg-slate-700/50 rounded-lg text-xs text-slate-300 mb-4">
                        {role.demo}
                      </div>

                      {/* Arrow */}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Get Started</span>
                        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md"
            >
              {/* Role Badge */}
              <div className="flex items-center justify-center mb-8">
                {selectedRole && (
                  <div className={`px-4 py-2 bg-gradient-to-r ${roles.find(r => r.id === selectedRole)?.gradient} rounded-full text-white font-medium text-sm`}>
                    {roles.find(r => r.id === selectedRole)?.name}
                  </div>
                )}
              </div>

              {/* Login Card */}
              <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-slate-400 mb-8">Sign in to your account</p>

                {/* Email Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 transition"
                      placeholder="your@email.com"
                      onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 transition"
                      placeholder="••••••••"
                      onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Phone Number — Donor only */}
                {selectedRole === 'donor' && (
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Mobile Number <span className="text-rose-400">*</span>
                      <span className="ml-2 text-xs text-slate-500 font-normal">SMS confirmations will be sent here</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                      <span className="absolute left-10 top-3 text-slate-400 text-sm select-none">+91</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                        className="w-full pl-20 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition"
                        placeholder="98765 43210"
                        maxLength={10}
                        onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                      />
                    </div>
                    {phone.length > 0 && phone.length < 10 && (
                      <p className="text-xs text-rose-400 mt-1">Enter all 10 digits of your mobile number</p>
                    )}
                    {phone.length === 10 && (
                      <p className="text-xs text-emerald-400 mt-1">✓ SMS will be sent to +91 {phone.slice(0, 5)} {phone.slice(5)}</p>
                    )}
                  </div>
                )}

                {/* For non-donor roles, keep mb-8 on password */}
                {selectedRole !== 'donor' && <div className="mb-2" />}

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogin}
                  disabled={loading}
                  className={`w-full py-3 rounded-lg font-semibold text-white transition-all mb-4 ${selectedRole === 'donor'
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 hover:shadow-lg hover:shadow-rose-500/50'
                      : selectedRole === 'ngo'
                        ? 'bg-gradient-to-r from-emerald-500 to-green-600 hover:shadow-lg hover:shadow-emerald-500/50'
                        : 'bg-gradient-to-r from-blue-500 to-cyan-600 hover:shadow-lg hover:shadow-blue-500/50'
                    } disabled:opacity-50`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Signing in...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </motion.button>

                {/* Back Button */}
                <button
                  onClick={handleBackToRoles}
                  className="w-full py-3 rounded-lg font-medium text-slate-300 border border-slate-600/50 hover:bg-slate-700/50 transition-all"
                >
                  Back to Roles
                </button>

                {/* Demo Notice */}
                <p className="text-xs text-slate-500 text-center mt-6">
                  Pre-filled with demo credentials. Password: demo123
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default ModernSignIn;
