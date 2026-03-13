import React, { useState } from 'react';
import { Lock, Download, Eye, EyeOff, CheckCircle, Clock, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Transaction {
  id: string;
  date: string;
  type: 'donation' | 'allocation' | 'expense' | 'transfer';
  from: string;
  to: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  category: string;
  evidence?: string;
  verificationId: string;
}

const TransparencyLedger: React.FC = () => {
  const [showVerificationIds, setShowVerificationIds] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const transactions: Transaction[] = [
    {
      id: '1',
      date: '2024-06-15',
      type: 'donation',
      from: 'Arjun Kumar',
      to: 'Rural Education Initiative',
      amount: 5000,
      status: 'completed',
      category: 'Education',
      verificationId: 'VER-2024-06-15-001',
      evidence: 'Receipt & Certificate'
    },
    {
      id: '2',
      date: '2024-06-10',
      type: 'allocation',
      from: 'NGO Wallet',
      to: 'School Construction - Phase 2',
      amount: 45000,
      status: 'completed',
      category: 'Infrastructure',
      verificationId: 'VER-2024-06-10-042'
    },
    {
      id: '3',
      date: '2024-06-08',
      type: 'expense',
      from: 'Project Fund',
      to: 'Construction Materials',
      amount: 25000,
      status: 'completed',
      category: 'Supplies',
      verificationId: 'VER-2024-06-08-089',
      evidence: 'Invoices & Photos'
    },
    {
      id: '4',
      date: '2024-06-05',
      type: 'donation',
      from: 'Priya Sharma',
      to: 'Healthcare Program',
      amount: 3500,
      status: 'completed',
      category: 'Healthcare',
      verificationId: 'VER-2024-06-05-156'
    },
    {
      id: '5',
      date: '2024-06-01',
      type: 'allocation',
      from: 'NGO Wallet',
      to: 'Medical Equipment',
      amount: 80000,
      status: 'pending',
      category: 'Healthcare',
      verificationId: 'VER-2024-06-01-203'
    }
  ];

  const ledgerData = [
    { date: '01', inflow: 15000, outflow: 5000, balance: 320000 },
    { date: '05', inflow: 20000, outflow: 12000, balance: 328000 },
    { date: '10', inflow: 18000, outflow: 45000, balance: 301000 },
    { date: '15', inflow: 25000, outflow: 18000, balance: 308000 },
    { date: '20', inflow: 22000, outflow: 35000, balance: 295000 },
    { date: '25', inflow: 28000, outflow: 22000, balance: 301000 },
    { date: '30', inflow: 32000, outflow: 25000, balance: 308000 }
  ];

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    if (status === 'pending') return <Clock className="w-4 h-4 text-yellow-400" />;
    return <XCircle className="w-4 h-4 text-red-400" />;
  };

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'bg-emerald-900/20 text-emerald-400';
    if (status === 'pending') return 'bg-yellow-900/20 text-yellow-400';
    return 'bg-red-900/20 text-red-400';
  };

  if (selectedTransaction) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedTransaction(null)}
          className="text-slate-400 hover:text-white transition flex items-center gap-2"
        >
          ← Back to Ledger
        </button>

        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700 space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Transaction Details</h2>
              <p className="text-slate-400">Transaction ID: {selectedTransaction.id}</p>
            </div>
            <div className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${getStatusColor(selectedTransaction.status)}`}>
              {getStatusIcon(selectedTransaction.status)}
              {selectedTransaction.status.charAt(0).toUpperCase() + selectedTransaction.status.slice(1)}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Date</p>
              <p className="font-bold">{selectedTransaction.date}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Type</p>
              <p className="font-bold capitalize">{selectedTransaction.type}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Amount</p>
              <p className="font-bold text-emerald-400">₹{selectedTransaction.amount.toLocaleString()}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Category</p>
              <p className="font-bold">{selectedTransaction.category}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-2">From</p>
              <p className="font-bold text-lg">{selectedTransaction.from}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-2">To</p>
              <p className="font-bold text-lg">{selectedTransaction.to}</p>
            </div>
          </div>

          {/* Verification ID */}
          <div className="bg-gradient-to-br from-blue-900/20 to-blue-900/10 border border-blue-700/30 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                Blockchain Verification
              </h3>
              <button
                onClick={() => setShowVerificationIds(!showVerificationIds)}
                className="text-blue-400 hover:text-blue-300"
              >
                {showVerificationIds ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="bg-slate-900 rounded p-4 font-mono text-sm">
              {showVerificationIds ? (
                <p className="text-blue-300 break-all">{selectedTransaction.verificationId}</p>
              ) : (
                <p className="text-slate-500">••••••••••••••••••••••••••••••••</p>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-3">
              ✓ This transaction is immutably recorded on the transparency ledger
            </p>
          </div>

          {selectedTransaction.evidence && (
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-2">Supporting Evidence</p>
              <p className="font-medium mb-3">{selectedTransaction.evidence}</p>
              <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300">
                <Download className="w-4 h-4" />
                Download Documents
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Ledger Balance Chart */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5 text-blue-400" />
          Ledger Balance Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={ledgerData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Legend />
            <Line type="monotone" dataKey="inflow" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="outflow" stroke="#f59e0b" strokeWidth={2} />
            <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Transparency Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-900/10 border border-emerald-700/30 rounded-lg p-4">
          <p className="text-emerald-400 font-bold">₹308,000</p>
          <p className="text-sm text-slate-400">Current Balance</p>
        </div>
        <div className="bg-gradient-to-br from-blue-900/20 to-blue-900/10 border border-blue-700/30 rounded-lg p-4">
          <p className="text-blue-400 font-bold">₹1,245,000</p>
          <p className="text-sm text-slate-400">Total Processed</p>
        </div>
        <div className="bg-gradient-to-br from-purple-900/20 to-purple-900/10 border border-purple-700/30 rounded-lg p-4">
          <p className="text-purple-400 font-bold">100%</p>
          <p className="text-sm text-slate-400">Transparency Score</p>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Transaction History</h3>
          <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400">Date</th>
                <th className="text-left py-3 px-4 text-slate-400">Type</th>
                <th className="text-left py-3 px-4 text-slate-400">From → To</th>
                <th className="text-right py-3 px-4 text-slate-400">Amount</th>
                <th className="text-left py-3 px-4 text-slate-400">Status</th>
                <th className="text-center py-3 px-4 text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                  <td className="py-3 px-4 text-slate-300">{tx.date}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-slate-700 rounded text-xs font-medium capitalize">
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">
                    <span className="text-xs">{tx.from} → {tx.to}</span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold">₹{tx.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(tx.status)}`}>
                      {getStatusIcon(tx.status)}
                      {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedTransaction(tx)}
                      className="text-blue-400 hover:text-blue-300 transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransparencyLedger;
