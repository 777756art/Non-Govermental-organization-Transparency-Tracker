import React from 'react';
import { TrendingUp, Users, Target, Award, Heart, BarChart3, Zap } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface DashboardViewProps {
  role?: 'donor' | 'admin' | 'ngo_manager';
}

const DashboardView: React.FC<DashboardViewProps> = ({ role = 'donor' }) => {
  const donationTrendData = [
    { month: 'Jan', donated: 5000, impact: 150 },
    { month: 'Feb', donated: 8000, impact: 240 },
    { month: 'Mar', donated: 6500, impact: 195 },
    { month: 'Apr', donated: 12000, impact: 360 },
    { month: 'May', donated: 9500, impact: 285 },
    { month: 'Jun', donated: 14000, impact: 420 }
  ];

  const impactDistribution = [
    { name: 'Education', value: 40, color: '#3b82f6' },
    { name: 'Healthcare', value: 30, color: '#10b981' },
    { name: 'Infrastructure', value: 20, color: '#f59e0b' },
    { name: 'Other', value: 10, color: '#8b5cf6' }
  ];

  const fundFlowData = [
    { stage: 'Donation', amount: 45000, percentage: 100 },
    { stage: 'Processing', amount: 43500, percentage: 96.7 },
    { stage: 'Allocated', amount: 40500, percentage: 90 },
    { stage: 'Utilized', amount: 35100, percentage: 78 }
  ];

  if (role === 'donor') {
    return (
      <div className="space-y-8">
        {/* Donor Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={<Heart className="w-5 h-5" />} label="Total Donated" value="₹45,000" color="emerald" />
          <StatCard icon={<Users className="w-5 h-5" />} label="People Helped" value="1,250+" color="blue" />
          <StatCard icon={<Target className="w-5 h-5" />} label="Projects Supported" value="8" color="orange" />
          <StatCard icon={<Award className="w-5 h-5" />} label="Impact Score" value="8,450" color="purple" />
        </div>

        {/* Donation Trend & Fund Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Donation Trend */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Donation Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={donationTrendData}>
                <defs>
                  <linearGradient id="colorDonated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Area type="monotone" dataKey="donated" stroke="#10b981" fillOpacity={1} fill="url(#colorDonated)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Fund Flow Chart */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              Fund Flow Transparency
            </h3>
            <div className="space-y-4">
              {fundFlowData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{item.stage}</span>
                    <span className="text-sm text-slate-400">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.percentage}% utilization</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Impact by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={donationTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Legend />
                <Area type="monotone" dataKey="impact" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Category Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={impactDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
                  {impactDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2 text-sm">
              {impactDistribution.map((cat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-slate-300">{cat.name}: {cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Donations */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-bold mb-4">Recent Donations</h3>
          <div className="space-y-3">
            {[
              { project: 'Rural Education Initiative', amount: '₹5,000', date: '2 days ago', status: 'Verified' },
              { project: 'Healthcare & Wellness Program', amount: '₹3,500', date: '1 week ago', status: 'Verified' },
              { project: 'Water & Sanitation', amount: '₹2,000', date: '2 weeks ago', status: 'Verified' }
            ].map((donation, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                <div>
                  <p className="font-medium">{donation.project}</p>
                  <p className="text-sm text-slate-400">{donation.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-emerald-400">{donation.amount}</p>
                  <p className="text-xs text-slate-400">{donation.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (role === 'ngo_manager') {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={<BarChart3 className="w-5 h-5" />} label="Total Raised" value="₹2,45,000" color="blue" />
          <StatCard icon={<Users className="w-5 h-5" />} label="Total Donors" value="342" color="emerald" />
          <StatCard icon={<Target className="w-5 h-5" />} label="Active Projects" value="12" color="orange" />
          <StatCard icon={<Heart className="w-5 h-5" />} label="Beneficiaries" value="5,800+" color="red" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Fundraising Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={donationTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Legend />
                <Line type="monotone" dataKey="donated" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Project Allocation</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={impactDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                  {impactDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  return <div>Admin Dashboard</div>;
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'emerald' | 'blue' | 'orange' | 'purple' | 'red';
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  const colorClass = {
    emerald: 'from-emerald-900/20 to-emerald-900/10 border-emerald-700/30',
    blue: 'from-blue-900/20 to-blue-900/10 border-blue-700/30',
    orange: 'from-orange-900/20 to-orange-900/10 border-orange-700/30',
    purple: 'from-purple-900/20 to-purple-900/10 border-purple-700/30',
    red: 'from-red-900/20 to-red-900/10 border-red-700/30'
  }[color];

  return (
    <div className={`bg-gradient-to-br ${colorClass} rounded-lg p-6 border`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm mb-2">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="text-slate-500">{icon}</div>
      </div>
    </div>
  );
}

export default DashboardView;
