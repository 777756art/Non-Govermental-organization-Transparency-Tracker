import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Building2, Shield, LogOut, Bell, Settings, Menu, X,
  TrendingUp, Users, DollarSign, Target, Award, CreditCard,
  FileText, Eye, LayoutDashboard, BookOpen, BarChart3, UserCog, ClipboardCheck,
  Home, Music, Zap
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

import TransparencyLedger from '../components/TransparencyLedger';
import ProjectTracker from '../components/ProjectTracker';
import DonorProfile from '../components/DonorProfile';
import AdminPanel from '../components/AdminPanel';
import DashboardView from '../components/DashboardView';
import NotificationCenter from '../components/NotificationCenter';
import OrphanagesTab from '../components/OrphanagesTab';
import NearbyFestivalsTab from '../components/NearbyFestivalsTab';
import SmsReceiptModal from '../components/SmsReceiptModal';
import LiveDonationTicker from '../components/LiveDonationTicker';
import ImpactCalculatorTab from '../components/ImpactCalculatorTab';
import LeaderboardTab from '../components/LeaderboardTab';
import DonationCertificate from '../components/DonationCertificate';
import { sendDonationSms, type SmsMessage } from '../utils/smsService';

/* ───────────────────────── Types ───────────────────────── */
interface ModernDashboardProps {
  role: 'donor' | 'ngo' | 'admin';
  userEmail: string;
  userPhone: string;
  onLogout: () => void;
}

interface NgoCampaign {
  id: string;
  name: string;
  target: number;
  raised: number;
  donors: number;
  status: 'active' | 'completed';
}

interface DonorData {
  name: string;
  totalDonated: number;
  activeCampaigns: number;
  impactScore: number;
  level: string;
  badges: string[];
  recentDonations: { id: string; campaign: string; amount: number; date: string }[];
}

/* ───────────────── Notification Data ───────────────────── */
const sampleNotifications = [
  { id: '1', type: 'success' as const, message: 'Your donation of ₹5,000 to Rural Education was verified!', timestamp: new Date(Date.now() - 3600000) },
  { id: '2', type: 'milestone' as const, message: 'Healthcare Initiative reached 80% of its goal!', timestamp: new Date(Date.now() - 86400000) },
  { id: '3', type: 'impact' as const, message: 'Your donations have helped 1,250+ people this month.', timestamp: new Date(Date.now() - 172800000) },
];

/* ───────────────── Stat Card Component ─────────────────── */
const StatCard: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  gradient: string;
  sub?: string;
}> = ({ icon: Icon, label, value, gradient, sub }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4 }}
    className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-all"
  >
    <div className={`bg-gradient-to-br ${gradient} rounded-xl w-12 h-12 flex items-center justify-center mb-4`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <p className="text-slate-400 text-sm font-medium mb-1">{label}</p>
    <p className="text-3xl font-bold text-white">{value}</p>
    {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
  </motion.div>
);

/* ───────────────── Nav Link Component ──────────────────── */
const NavLink: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
  badge?: number;
}> = ({ icon: Icon, label, active, onClick, color, badge }) => {
  const colorMap: Record<string, string> = {
    rose: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };
  return (
    <motion.button
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all border ${active ? colorMap[color] : 'text-slate-400 hover:text-white hover:bg-slate-700/50 border-transparent'
        }`}
    >
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5" />
        <span className="font-medium text-sm">{label}</span>
      </div>
      {badge !== undefined && badge > 0 && (
        <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{badge}</span>
      )}
    </motion.button>
  );
};

/* ───────────────────── Donation Modal ──────────────────── */
const DonationPanel: React.FC<{
  campaigns: NgoCampaign[];
  onDonate: (campaignId: string, amount: number) => void;
}> = ({ campaigns, onDonate }) => {
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [donationAmount, setDonationAmount] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleDonate = () => {
    if (!selectedCampaign || !donationAmount || isNaN(Number(donationAmount)) || Number(donationAmount) <= 0) {
      toast.error('Please select a campaign and enter a valid amount');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      onDonate(selectedCampaign, Number(donationAmount));
      setProcessing(false);
      setDonationAmount('');
      setSelectedCampaign('');
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
      <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-2">Make a Donation</h2>
        <p className="text-slate-400 mb-8">Your donation is tracked transparently on the ledger</p>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-3">Choose Campaign</label>
          <div className="grid md:grid-cols-3 gap-3">
            {campaigns.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCampaign(c.id)}
                className={`p-4 rounded-xl text-left border transition-all ${selectedCampaign === c.id
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-white'
                  : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500 text-slate-300'
                  }`}
              >
                <p className="font-semibold text-sm mb-1">{c.name}</p>
                <p className="text-xs text-slate-400">₹{c.raised.toLocaleString()} / ₹{c.target.toLocaleString()}</p>
                <div className="mt-2 w-full bg-slate-700 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${Math.min((c.raised / c.target) * 100, 100)}%` }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-3">Amount (₹)</label>
          <input
            type="number"
            value={donationAmount}
            onChange={e => setDonationAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {[500, 1000, 2500, 5000, 10000].map(a => (
              <button
                key={a}
                onClick={() => setDonationAmount(String(a))}
                className="px-4 py-2 rounded-lg bg-slate-700/60 hover:bg-slate-600/60 text-white text-sm border border-slate-600/50 transition"
              >
                ₹{a.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDonate}
          disabled={processing}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/40 transition-all disabled:opacity-50"
        >
          {processing ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2"><CreditCard className="w-5 h-5" /> Donate Now</span>
          )}
        </motion.button>
        <p className="text-xs text-slate-500 text-center mt-4">🔒 Secure · Every rupee tracked on the transparency ledger</p>
      </div>
    </motion.div>
  );
};

/* ───────────── NGO Donors Tab ──────────────────────────── */
const NgoDonorsTab: React.FC<{ campaigns: NgoCampaign[] }> = ({ campaigns }) => {
  const donors = [
    { name: 'Arjun Kumar', email: 'arjun@demo.com', amount: 15000, campaigns: 3, date: '2024-06-15', badge: 'Gold' },
    { name: 'Priya Sharma', email: 'priya@demo.com', amount: 8500, campaigns: 2, date: '2024-06-12', badge: 'Silver' },
    { name: 'Rahul Verma', email: 'rahul@demo.com', amount: 5000, campaigns: 1, date: '2024-06-10', badge: 'Bronze' },
    { name: 'Sneha Patel', email: 'sneha@demo.com', amount: 22000, campaigns: 4, date: '2024-06-08', badge: 'Platinum' },
    { name: 'Vikram Singh', email: 'vikram@demo.com', amount: 3500, campaigns: 1, date: '2024-06-05', badge: 'Bronze' },
  ];
  const badgeColor: Record<string, string> = {
    Platinum: 'text-cyan-400 bg-cyan-900/20',
    Gold: 'text-yellow-400 bg-yellow-900/20',
    Silver: 'text-slate-300 bg-slate-700/50',
    Bronze: 'text-orange-400 bg-orange-900/20',
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Donors" value={donors.length} gradient="from-emerald-500 to-teal-600" />
        <StatCard icon={DollarSign} label="Total Raised" value={`₹${campaigns.reduce((s, c) => s + c.raised, 0).toLocaleString()}`} gradient="from-blue-500 to-cyan-600" />
        <StatCard icon={Award} label="Avg. Donation" value={`₹${Math.round(donors.reduce((s, d) => s + d.amount, 0) / donors.length).toLocaleString()}`} gradient="from-purple-500 to-pink-600" />
      </div>
      <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white">Donor Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50">
                {['Donor', 'Total Donated', 'Campaigns', 'Badge', 'Last Donation'].map(h => (
                  <th key={h} className="text-left py-3 px-6 text-slate-400 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donors.map((d, i) => (
                <tr key={i} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm">{d.name[0]}</div>
                      <div><p className="font-medium text-white">{d.name}</p><p className="text-xs text-slate-400">{d.email}</p></div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-semibold text-emerald-400">₹{d.amount.toLocaleString()}</td>
                  <td className="py-4 px-6 text-slate-300">{d.campaigns}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${badgeColor[d.badge]}`}>{d.badge}</span>
                  </td>
                  <td className="py-4 px-6 text-slate-400">{d.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

/* ───────────── NGO Expense Submission Tab ──────────────── */
const NgoExpenseTab: React.FC = () => {
  const [expenses, setExpenses] = useState([
    { id: 1, category: 'Materials', description: 'School books and supplies', amount: 25000, status: 'approved', date: '2024-06-15' },
    { id: 2, category: 'Salary', description: 'Field coordinators - June', amount: 60000, status: 'pending', date: '2024-06-10' },
    { id: 3, category: 'Transport', description: 'Vehicle hire for outreach', amount: 8500, status: 'approved', date: '2024-06-08' },
    { id: 4, category: 'Infrastructure', description: 'Classroom furniture', amount: 45000, status: 'flagged', date: '2024-06-01' },
  ]);
  const [form, setForm] = useState({ category: '', description: '', amount: '' });
  const statusColor: Record<string, string> = {
    approved: 'text-emerald-400 bg-emerald-900/20',
    pending: 'text-yellow-400 bg-yellow-900/20',
    flagged: 'text-red-400 bg-red-900/20',
  };
  const handleSubmit = () => {
    if (!form.category || !form.description || !form.amount) { toast.error('Fill all fields'); return; }
    setExpenses(prev => [...prev, { id: Date.now(), category: form.category, description: form.description, amount: Number(form.amount), status: 'pending', date: new Date().toISOString().split('T')[0] }]);
    setForm({ category: '', description: '', amount: '' });
    toast.success('Expense submitted for admin review!');
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Log New Expense</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:border-emerald-500">
            <option value="">Select Category</option>
            {['Salary', 'Materials', 'Transport', 'Infrastructure', 'Admin'].map(c => <option key={c}>{c}</option>)}
          </select>
          <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="Description" className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
          <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
            placeholder="Amount (₹)" className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
        </div>
        <button onClick={handleSubmit} className="mt-4 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition">
          Submit Expense
        </button>
      </div>
      <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-700/50"><h3 className="text-xl font-bold text-white">Expense Log</h3></div>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-700/50">
            {['Date', 'Category', 'Description', 'Amount', 'Status'].map(h => <th key={h} className="text-left py-3 px-6 text-slate-400">{h}</th>)}
          </tr></thead>
          <tbody>
            {expenses.map(e => (
              <tr key={e.id} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition">
                <td className="py-3 px-6 text-slate-400">{e.date}</td>
                <td className="py-3 px-6"><span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">{e.category}</span></td>
                <td className="py-3 px-6 text-slate-300">{e.description}</td>
                <td className="py-3 px-6 font-semibold text-white">₹{e.amount.toLocaleString()}</td>
                <td className="py-3 px-6"><span className={`px-2 py-1 rounded text-xs font-medium ${statusColor[e.status]}`}>{e.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

/* ─────────────────── MAIN DASHBOARD ───────────────────── */
const ModernDashboard: React.FC<ModernDashboardProps> = ({ role, userEmail, userPhone, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [smsReceipt, setSmsReceipt] = useState<SmsMessage | null>(null);
  const [certificate, setCertificate] = useState<{ donorName: string; amount: number; campaign: string; txnId: string; date: string } | null>(null);

  /* Use real phone from login */
  const donorPhone = userPhone ? `+91${userPhone}` : '';

  const [campaigns, setCampaigns] = useState<NgoCampaign[]>([
    { id: '1', name: 'Rural Education', target: 500000, raised: 385000, donors: 234, status: 'active' },
    { id: '2', name: 'Healthcare Program', target: 300000, raised: 280000, donors: 456, status: 'active' },
    { id: '3', name: 'Clean Water Project', target: 750000, raised: 750000, donors: 389, status: 'completed' },
  ]);

  const [donorData, setDonorData] = useState<DonorData>({
    name: userEmail.split('@')[0].charAt(0).toUpperCase() + userEmail.split('@')[0].slice(1),
    totalDonated: 45000,
    activeCampaigns: 4,
    impactScore: 8450,
    level: 'Gold Impact Leader',
    badges: ['Early Supporter', 'Generous Heart', 'Consistent Donor'],
    recentDonations: [
      { id: '1', campaign: 'Rural Education', amount: 5000, date: '2 days ago' },
      { id: '2', campaign: 'Healthcare Program', amount: 3000, date: '5 days ago' },
      { id: '3', campaign: 'Clean Water Project', amount: 2500, date: '1 week ago' },
    ],
  });

  const handleDonate = async (campaignId: string, amount: number) => {
    const camp = campaigns.find(c => c.id === campaignId);
    if (!camp) return;
    setDonorData(prev => ({
      ...prev,
      totalDonated: prev.totalDonated + amount,
      impactScore: prev.impactScore + Math.round(amount / 10),
      recentDonations: [
        { id: String(Date.now()), campaign: camp.name, amount, date: 'just now' },
        ...prev.recentDonations,
      ],
    }));
    setCampaigns(prev => prev.map(c => c.id === campaignId ? { ...c, raised: c.raised + amount, donors: c.donors + 1 } : c));
    toast.success(`🎉 Donated ₹${amount.toLocaleString()} to ${camp.name}!`);
    toast.success('Your donation is now on the Transparency Ledger ✅', { duration: 4000 });

    /* ── Milestone celebration ── */
    const newRaised = camp.raised + amount;
    const pct = (newRaised / camp.target) * 100;
    if (pct >= 100 && camp.raised < camp.target) toast.success(`🎊 CAMPAIGN FULLY FUNDED! ${camp.name} reached its goal!`, { duration: 6000 });
    else if (pct >= 75 && camp.raised / camp.target < 0.75) toast(`🔥 75% milestone reached for ${camp.name}!`, { icon: '🎯', duration: 4000 });
    else if (pct >= 50 && camp.raised / camp.target < 0.50) toast(`⚡ Halfway there! ${camp.name} hit 50%!`, { icon: '💫', duration: 4000 });

    /* ── Show Donation Certificate ── */
    const txnId = `TXN${Date.now()}`;
    setCertificate({
      donorName: donorData.name,
      amount,
      campaign: camp.name,
      txnId,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    });

    /* ── Send REAL SMS via backend ── */
    if (donorPhone) {
      try {
        const receipt = await sendDonationSms({
          phone: donorPhone,
          donorName: donorData.name,
          amount,
          destination: camp.name,
          type: 'donation',
        });
        setSmsReceipt(receipt);
      } catch {
        toast.error('📵 SMS could not be delivered. Check server/.env config.', { duration: 5000 });
      }
    }

    setActiveTab('ledger');
  };

  const roleConfig = {
    donor: { color: 'rose', gradient: 'from-rose-500 to-pink-600', icon: Heart, name: 'Donor' },
    ngo: { color: 'emerald', gradient: 'from-emerald-500 to-green-600', icon: Building2, name: 'NGO Manager' },
    admin: { color: 'blue', gradient: 'from-blue-500 to-cyan-600', icon: Shield, name: 'Super Admin' },
  };
  const rc = roleConfig[role];

  const navItems = {
    donor: [
      { tab: 'overview', icon: LayoutDashboard, label: 'Overview' },
      { tab: 'donate', icon: CreditCard, label: 'Make Donation' },
      { tab: 'ledger', icon: Eye, label: 'Transparency Ledger' },
      { tab: 'projects', icon: Target, label: 'Projects' },
      { tab: 'orphanages', icon: Home, label: 'Orphanages' },
      { tab: 'festivals', icon: Music, label: 'Nearby Festivals' },
      { tab: 'impact', icon: Zap, label: '🧮 Impact Calculator' },
      { tab: 'leaderboard', icon: Award, label: '🏆 Leaderboard' },
      { tab: 'profile', icon: Users, label: 'My Profile' },
      { tab: 'notifications', icon: Bell, label: 'Notifications', badge: 3 },
    ],
    ngo: [
      { tab: 'overview', icon: LayoutDashboard, label: 'Overview' },
      { tab: 'campaigns', icon: Target, label: 'Campaigns' },
      { tab: 'donors', icon: Users, label: 'Donors' },
      { tab: 'expenses', icon: FileText, label: 'Expenses' },
      { tab: 'fundraising', icon: TrendingUp, label: 'Fundraising Analytics' },
      { tab: 'orphanages', icon: Home, label: 'Orphanages' },
      { tab: 'festivals', icon: Music, label: 'Nearby Festivals' },
    ],
    admin: [
      { tab: 'overview', icon: LayoutDashboard, label: 'Platform Stats' },
      { tab: 'compliance', icon: ClipboardCheck, label: 'Compliance' },
      { tab: 'users', icon: UserCog, label: 'User Management' },
      { tab: 'projects', icon: BookOpen, label: 'All Projects' },
      { tab: 'analytics', icon: BarChart3, label: 'Analytics' },
      { tab: 'orphanages', icon: Home, label: 'Orphanages' },
      { tab: 'festivals', icon: Music, label: 'Nearby Festivals' },
    ],
  };

  const tabTitle: Record<string, string> = {
    overview: role === 'admin' ? 'Platform Statistics' : 'Dashboard Overview',
    donate: 'Make a Donation',
    ledger: 'Transparency Ledger',
    projects: 'Projects',
    profile: 'My Profile',
    notifications: 'Notifications',
    campaigns: 'Your Campaigns',
    donors: 'Donor Directory',
    expenses: 'Expense Management',
    fundraising: 'Fundraising Analytics',
    compliance: 'Compliance & Audit',
    users: 'User Management',
    analytics: 'Platform Analytics',
    orphanages: '🏠 Orphanages & Child Homes',
    festivals: '🎉 Nearby Festivals & Events',
    impact: '🧮 Impact Calculator',
    leaderboard: '🏆 Donor Leaderboard',
  };

  const closeSidebar = (tab: string) => { setActiveTab(tab); setSidebarOpen(false); };

  const renderContent = () => {
    // SHARED TABS (all roles)
    if (activeTab === 'orphanages') return <OrphanagesTab donorPhone={donorPhone} donorName={donorData.name} />;
    if (activeTab === 'festivals') return <NearbyFestivalsTab donorPhone={donorPhone} donorName={donorData.name} />;
    if (activeTab === 'impact') return <ImpactCalculatorTab />;
    if (activeTab === 'leaderboard') return <LeaderboardTab />;

    // DONOR TABS
    if (role === 'donor') {
      if (activeTab === 'overview') return <DashboardView role="donor" />;
      if (activeTab === 'donate') return <DonationPanel campaigns={campaigns} onDonate={handleDonate} />;
      if (activeTab === 'ledger') return <TransparencyLedger />;
      if (activeTab === 'projects') return <ProjectTracker />;
      if (activeTab === 'profile') return <DonorProfile user={{ name: donorData.name, email: userEmail, totalDonated: donorData.totalDonated, level: donorData.level }} />;
      if (activeTab === 'notifications') return <NotificationCenter notifications={sampleNotifications} />;
    }
    // NGO TABS
    if (role === 'ngo') {
      if (activeTab === 'overview') return <DashboardView role="ngo_manager" />;
      if (activeTab === 'campaigns') return <NgoCampaignsTab campaigns={campaigns} setCampaigns={setCampaigns} />;
      if (activeTab === 'donors') return <NgoDonorsTab campaigns={campaigns} />;
      if (activeTab === 'expenses') return <NgoExpenseTab />;
      if (activeTab === 'fundraising') return <DashboardView role="ngo_manager" />;
    }
    // ADMIN TABS
    if (role === 'admin') {
      if (activeTab === 'overview') return <AdminPanel />;
      if (activeTab === 'compliance') return <AdminPanel />;
      if (activeTab === 'users') return <AdminPanel />;
      if (activeTab === 'projects') return <ProjectTracker />;
      if (activeTab === 'analytics') return <AdminPanel />;
    }
    return null;
  };

  return (
    <>
      <Toaster position="top-center" toastOptions={{ style: { background: '#1e293b', color: '#fff', border: '1px solid #334155' } }} />
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex">

        {/* Sidebar */}
        <motion.aside
          className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}
        >
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${rc.gradient} rounded-xl flex items-center justify-center`}>
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Impact Hub</p>
                <p className="text-xs text-slate-400">NGO Transparency</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Badge */}
          <div className="p-4 mx-4 mt-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${rc.gradient} rounded-full flex items-center justify-center`}>
                <rc.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{rc.name}</p>
                <p className="text-slate-400 text-xs truncate">{userEmail}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {navItems[role].map(item => (
              <NavLink
                key={item.tab}
                icon={item.icon}
                label={item.label}
                active={activeTab === item.tab}
                onClick={() => closeSidebar(item.tab)}
                color={rc.color}
                badge={(item as any).badge}
              />
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-800">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition font-medium text-sm"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </motion.button>
          </div>
        </motion.aside>

        {/* Overlay for mobile */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Main area */}
        <div className="flex-1 flex flex-col min-w-0" style={{ paddingBottom: '36px' }}>
          {/* Top bar */}
          <header className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-400 hover:text-white">
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-white">{tabTitle[activeTab]}</h1>
                <p className="text-xs text-slate-400 hidden sm:block">Impact Hub · NGO Transparency Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                onClick={() => closeSidebar('notifications')}
                className="relative p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              </motion.button>
              <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-6 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* ── Live Donation Ticker — fixed at very bottom ── */}
      <div className="fixed bottom-0 left-0 right-0 z-30">
        <LiveDonationTicker />
      </div>

      {/* SMS Receipt Modal */}
      <SmsReceiptModal message={smsReceipt} onClose={() => setSmsReceipt(null)} />

      {/* Donation Certificate */}
      {certificate && (
        <DonationCertificate
          donorName={certificate.donorName}
          amount={certificate.amount}
          campaign={certificate.campaign}
          txnId={certificate.txnId}
          date={certificate.date}
          onClose={() => setCertificate(null)}
        />
      )}
    </>
  );
};

/* ─────────── NGO Campaigns Tab (inline) ─────────────────── */
const NgoCampaignsTab: React.FC<{ campaigns: NgoCampaign[]; setCampaigns: React.Dispatch<React.SetStateAction<NgoCampaign[]>> }> = ({ campaigns, setCampaigns }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', target: '' });

  const handleCreate = () => {
    if (!form.name || !form.target) { toast.error('Fill all fields'); return; }
    setCampaigns(prev => [...prev, { id: String(Date.now()), name: form.name, target: Number(form.target), raised: 0, donors: 0, status: 'active' }]);
    setForm({ name: '', target: '' });
    setShowForm(false);
    toast.success('Campaign created!');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard icon={Target} label="Active Campaigns" value={campaigns.filter(c => c.status === 'active').length} gradient="from-emerald-500 to-green-600" />
        <StatCard icon={DollarSign} label="Total Raised" value={`₹${campaigns.reduce((s, c) => s + c.raised, 0).toLocaleString()}`} gradient="from-blue-500 to-cyan-600" />
        <StatCard icon={Users} label="Total Donors" value={campaigns.reduce((s, c) => s + c.donors, 0)} gradient="from-purple-500 to-pink-600" />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Your Campaigns</h3>
        <button onClick={() => setShowForm(v => !v)} className="px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-sm font-medium hover:bg-emerald-500/30 transition">
          + New Campaign
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
          <h4 className="font-bold text-white mb-4">Create Campaign</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Campaign Name"
              className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
            <input type="number" value={form.target} onChange={e => setForm(f => ({ ...f, target: e.target.value }))} placeholder="Funding Goal (₹)"
              className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleCreate} className="px-5 py-2 bg-emerald-500 text-white rounded-xl font-semibold text-sm hover:bg-emerald-600 transition">Create</button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2 bg-slate-700 text-slate-300 rounded-xl text-sm hover:bg-slate-600 transition">Cancel</button>
          </div>
        </motion.div>
      )}

      <div className="space-y-4">
        {campaigns.map(c => {
          const pct = Math.min(Math.round((c.raised / c.target) * 100), 100);
          return (
            <motion.div key={c.id} whileHover={{ y: -2 }} className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{c.name}</h4>
                  <p className="text-sm text-slate-400">{c.donors} donors · {c.status === 'active' ? '🟢 Active' : '✅ Completed'}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${c.status === 'active' ? 'bg-emerald-900/30 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>{pct}% funded</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>₹{c.raised.toLocaleString()} raised</span>
                <span>Goal: ₹{c.target.toLocaleString()}</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.2 }}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ModernDashboard;
