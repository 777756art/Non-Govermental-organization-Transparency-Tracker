import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, LogOut, Bell, Settings, BarChart3, Users, TrendingUp } from 'lucide-react';
import DashboardView from '../components/DashboardView';
import ProjectTracker from '../components/ProjectTracker';
import DonorProfile from '../components/DonorProfile';
import TransparencyLedger from '../components/TransparencyLedger';
import AdminPanel from '../components/AdminPanel';
import NotificationCenter from '../components/NotificationCenter';

interface DashboardPageProps {
  userRole: string;
  onLogout: () => void;
}

export default function DashboardPage({ userRole, onLogout }: DashboardPageProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getRoleTitle = (role: string): string => {
    switch (role) {
      case 'donor':
        return 'Donor Dashboard';
      case 'ngo':
        return 'NGO Manager Dashboard';
      case 'admin':
        return 'Admin Control Panel';
      default:
        return 'Dashboard';
    }
  };

  const getTabs = (role: string) => {
    const baseTabs = [
      { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    ];

    if (role === 'donor') {
      return [
        ...baseTabs,
        { id: 'projects', label: 'Projects', icon: TrendingUp },
        { id: 'profile', label: 'My Profile', icon: Heart },
        { id: 'ledger', label: 'Ledger', icon: Users },
      ];
    } else if (role === 'ngo') {
      return [
        ...baseTabs,
        { id: 'projects', label: 'Projects', icon: TrendingUp },
        { id: 'ledger', label: 'Ledger', icon: Users },
      ];
    } else if (role === 'admin') {
      return [
        ...baseTabs,
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'compliance', label: 'Compliance', icon: Settings },
      ];
    }

    return baseTabs;
  };

  const tabs = getTabs(userRole);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        if (userRole === 'admin') {
          return <AdminPanel />;
        } else if (userRole === 'ngo') {
          return <DashboardView />;
        }
        return <DashboardView />;

      case 'projects':
        return <ProjectTracker />;

      case 'profile':
        return userRole === 'donor' ? <DonorProfile user={{}} /> : null;

      case 'ledger':
        return <TransparencyLedger />;

      case 'users':
      case 'compliance':
        return <AdminPanel />;

      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">NGO Impact Hub</h1>
                <p className="text-xs text-slate-400">{getRoleTitle(userRole)}</p>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all duration-300"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50">
                    <NotificationCenter notifications={[]} />
                  </div>
                )}
              </div>

              {/* Settings */}
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all duration-300">
                <Settings className="w-5 h-5" />
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-slate-800/30 border-b border-slate-700 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-4 font-semibold whitespace-nowrap border-b-2 transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'text-emerald-400 border-emerald-400'
                      : 'text-slate-400 border-transparent hover:text-slate-300'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
