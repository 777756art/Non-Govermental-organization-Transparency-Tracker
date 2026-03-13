import React from 'react';
import { Bell, Heart, Target, TrendingUp, Trash2, Archive } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'milestone' | 'impact';
  message: string;
  timestamp: Date;
}

interface NotificationCenterProps {
  notifications: Notification[];
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications }) => {
  const getNotificationIcon = (type: string) => {
    if (type === 'success') return <Heart className="w-5 h-5 text-emerald-400" />;
    if (type === 'milestone') return <Target className="w-5 h-5 text-blue-400" />;
    if (type === 'impact') return <TrendingUp className="w-5 h-5 text-purple-400" />;
    return <Bell className="w-5 h-5 text-yellow-400" />;
  };

  const getNotificationColor = (type: string) => {
    if (type === 'success') return 'bg-emerald-900/20 border-emerald-700/30';
    if (type === 'milestone') return 'bg-blue-900/20 border-blue-700/30';
    if (type === 'impact') return 'bg-purple-900/20 border-purple-700/30';
    return 'bg-yellow-900/20 border-yellow-700/30';
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Bell className="w-6 h-6" />
          Notifications
        </h2>
        <p className="text-slate-400">{notifications.length} unread</p>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-slate-800 rounded-lg p-12 text-center border border-slate-700">
          <Bell className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`border rounded-lg p-4 flex items-start justify-between gap-4 ${getNotificationColor(notification.type)}`}
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="pt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <p className="text-white mb-1">{notification.message}</p>
                  <p className="text-xs text-slate-400">{formatTime(notification.timestamp)}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-700/50 rounded-lg transition">
                  <Archive className="w-4 h-4 text-slate-400" />
                </button>
                <button className="p-2 hover:bg-slate-700/50 rounded-lg transition">
                  <Trash2 className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Notification Settings */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mt-8">
        <h3 className="font-bold mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {[
            { label: 'Donation Confirmations', enabled: true },
            { label: 'Milestone Updates', enabled: true },
            { label: 'Impact Reports', enabled: true },
            { label: 'New Project Alerts', enabled: false }
          ].map((pref, idx) => (
            <label key={idx} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked={pref.enabled} className="w-4 h-4 rounded" />
              <span className="text-sm">{pref.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
