import React from 'react';
import { Award, Star, Zap, Heart, Calendar, Mail, Phone, MapPin, Settings } from 'lucide-react';

interface DonorProfileProps {
  user: any;
}

const DonorProfile: React.FC<DonorProfileProps> = ({ user }) => {
  const achievements = [
    { icon: '🏅', label: 'Regular Donor', description: 'Donated 6 months in a row' },
    { icon: '💚', label: 'First Donation', description: 'Made your first donation' },
    { icon: '⭐', label: 'Project Champion', description: 'Fully funded a project alone' },
    { icon: '🚀', label: 'Early Adopter', description: 'Joined in the first month' }
  ];

  const monthlyBreakdown = [
    { month: 'January', amount: 5000, projects: 2 },
    { month: 'February', amount: 8000, projects: 3 },
    { month: 'March', amount: 6500, projects: 2 },
    { month: 'April', amount: 12000, projects: 4 },
    { month: 'May', amount: 9500, projects: 3 },
    { month: 'June', amount: 4000, projects: 1 }
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-lg p-8 border border-slate-600">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-3xl font-bold">{user.name}</h2>
              <p className="text-slate-400 mb-2">{user.email}</p>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-emerald-600 rounded-full text-sm font-medium">{user.level}</span>
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  Impact Score: 8,450
                </span>
              </div>
            </div>
          </div>
          <button className="bg-slate-700 hover:bg-slate-600 p-3 rounded-lg transition">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-slate-400 text-sm mb-1">Total Donated</p>
            <p className="text-2xl font-bold text-emerald-400">₹{user.totalDonated.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Projects Supported</p>
            <p className="text-2xl font-bold text-blue-400">8</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">People Helped</p>
            <p className="text-2xl font-bold text-purple-400">1,250+</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Member Since</p>
            <p className="text-2xl font-bold text-orange-400">180 days</p>
          </div>
        </div>
      </div>

      {/* Badges & Achievements */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Achievements & Badges
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement, idx) => (
            <div key={idx} className="bg-slate-700/50 rounded-lg p-4 text-center hover:bg-slate-700 transition">
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <h4 className="font-bold text-sm mb-1">{achievement.label}</h4>
              <p className="text-xs text-slate-400">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Gamification Progress */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          Donation Levels
        </h3>
        <div className="space-y-4">
          {[
            { level: 'Bronze Supporter', current: '₹5,000', next: '₹10,000', progress: 50 },
            { level: 'Silver Champion', current: '₹45,000', next: '₹50,000', progress: 90 },
            { level: 'Gold Impact Leader', current: 'Achieved!', next: '-', progress: 100 }
          ].map((tier, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{tier.level}</span>
                <span className="text-sm text-slate-400">{tier.current} {tier.next !== '-' && `→ ${tier.next}`}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-orange-500 h-full transition-all"
                  style={{ width: `${tier.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Contribution */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" />
          Monthly Contributions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-3 text-slate-400">Month</th>
                <th className="text-right py-3 px-3 text-slate-400">Amount</th>
                <th className="text-right py-3 px-3 text-slate-400">Projects</th>
                <th className="text-right py-3 px-3 text-slate-400">Impact</th>
              </tr>
            </thead>
            <tbody>
              {monthlyBreakdown.map((row, idx) => (
                <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                  <td className="py-3 px-3">{row.month}</td>
                  <td className="text-right py-3 px-3 font-medium text-emerald-400">₹{row.amount.toLocaleString()}</td>
                  <td className="text-right py-3 px-3 text-slate-400">{row.projects}</td>
                  <td className="text-right py-3 px-3">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-4 h-4 text-red-400" />
                      {Math.round(row.amount / 4)} lives
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contact & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-xl font-bold mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <p className="font-medium">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="font-medium">Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-xl font-bold mb-4">Preferences</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span>Email monthly impact report</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span>Notifications for new projects</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded" />
              <span>Share profile publicly</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span>2-Factor Authentication</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorProfile;
