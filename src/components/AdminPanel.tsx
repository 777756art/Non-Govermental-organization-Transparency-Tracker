import React, { useState } from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'compliance' | 'users'>('overview');

  const systemStats = [
    { label: 'Active NGOs', value: '24', icon: '🏢', trend: '+3' },
    { label: 'Total Donors', value: '8,542', icon: '👥', trend: '+342' },
    { label: 'Total Raised', value: '₹2.4Cr', icon: '💰', trend: '+₹45L' },
    { label: 'Compliance Score', value: '98.5%', icon: '✓', trend: '+0.5%' }
  ];

  const platformData = [
    { month: 'Jan', ngos: 18, donors: 4200, raised: 85 },
    { month: 'Feb', ngos: 19, donors: 5100, raised: 120 },
    { month: 'Mar', ngos: 21, donors: 6200, raised: 165 },
    { month: 'Apr', ngos: 23, donors: 7100, raised: 210 },
    { month: 'May', ngos: 24, donors: 8000, raised: 235 },
    { month: 'Jun', ngos: 24, donors: 8542, raised: 240 }
  ];

  const flaggedTransactions = [
    { id: 1, ngo: 'EduCare Foundation', amount: 150000, date: '2024-06-20', reason: 'Large allocation', status: 'pending' },
    { id: 2, ngo: 'Health First NGO', amount: 85000, date: '2024-06-18', reason: 'Pattern mismatch', status: 'approved' },
    { id: 3, ngo: 'Community Aid', amount: 45000, date: '2024-06-15', reason: 'Documentation incomplete', status: 'rejected' }
  ];

  return (
    <div className="space-y-8">
      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {systemStats.map((stat, idx) => (
          <div key={idx} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
            <p className="text-xs text-emerald-400">↑ {stat.trend} this month</p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-4 border-b border-slate-700">
        {['overview', 'compliance', 'users'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`py-3 px-4 font-medium capitalize transition ${
              activeTab === tab
                ? 'border-b-2 border-emerald-500 text-emerald-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            {tab === 'overview' && '📊 Overview'}
            {tab === 'compliance' && '🔒 Compliance'}
            {tab === 'users' && '👥 Users'}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Platform Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Legend />
                <Bar dataKey="ngos" fill="#3b82f6" />
                <Bar dataKey="donors" fill="#10b981" />
                <Bar dataKey="raised" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Revenue Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Legend />
                <Line type="monotone" dataKey="raised" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Compliance Tab */}
      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Flagged Transactions
              </h3>
              <div className="space-y-3">
                {flaggedTransactions.map(tx => (
                  <div key={tx.id} className="p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{tx.ngo}</p>
                        <p className="text-sm text-slate-400">{tx.reason}</p>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        tx.status === 'approved' ? 'bg-emerald-900/20 text-emerald-400' :
                        tx.status === 'rejected' ? 'bg-red-900/20 text-red-400' :
                        'bg-yellow-900/20 text-yellow-400'
                      }`}>
                        {tx.status}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{tx.date}</span>
                      <span className="font-semibold">₹{tx.amount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                Audit Status
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Q1 Audit</span>
                    <span className="text-emerald-400">Complete</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-emerald-500 h-full w-full rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Q2 Audit</span>
                    <span className="text-yellow-400">In Progress - 75%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-yellow-500 h-full w-3/4 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Fraud Detection</span>
                    <span className="text-blue-400">Active</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">0 anomalies detected this month</p>
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Reports */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">Available Reports</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Monthly Compliance', 'Donation Audit', 'Impact Verification'].map((report, idx) => (
                <button
                  key={idx}
                  className="p-4 border border-slate-700 rounded-lg hover:border-slate-600 hover:bg-slate-700/50 transition text-left"
                >
                  <p className="font-medium mb-2">{report}</p>
                  <p className="text-sm text-slate-400 mb-3">Generated: 2024-06-30</p>
                  <div className="text-sm text-blue-400 hover:text-blue-300">Download PDF →</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold mb-4">User Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400">Name</th>
                    <th className="text-left py-3 px-4 text-slate-400">Role</th>
                    <th className="text-left py-3 px-4 text-slate-400">Status</th>
                    <th className="text-center py-3 px-4 text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Arjun Kumar', role: 'Donor', status: 'active', email: 'arjun@example.com' },
                    { name: 'EduCare Foundation', role: 'NGO Manager', status: 'active', email: 'educare@ngo.org' },
                    { name: 'Priya Sharma', role: 'Donor', status: 'active', email: 'priya@example.com' },
                    { name: 'Health First', role: 'NGO Manager', status: 'suspended', email: 'health@ngo.org' }
                  ].map((user, idx) => (
                    <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{user.role}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          user.status === 'active' ? 'bg-emerald-900/20 text-emerald-400' : 'bg-red-900/20 text-red-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button className="text-blue-400 hover:text-blue-300 text-sm">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
