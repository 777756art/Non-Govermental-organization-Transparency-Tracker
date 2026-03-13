import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Crown, TrendingUp, Zap } from 'lucide-react';

interface LeaderEntry {
    rank: number;
    name: string;
    city: string;
    totalDonated: number;
    impactScore: number;
    streak: number;             // months in a row
    badges: string[];
    avatar: string;             // initials
    gradient: string;
}

const LEADERBOARD: LeaderEntry[] = [
    { rank: 1, name: 'Sunita Patel', city: 'Mumbai', totalDonated: 125000, impactScore: 14200, streak: 18, badges: ['🏅 Champion', '🔥 Streak King', '💎 Diamond'], avatar: 'SP', gradient: 'from-yellow-400 to-amber-500' },
    { rank: 2, name: 'Rajesh Kumar', city: 'Delhi', totalDonated: 98500, impactScore: 11200, streak: 12, badges: ['🥈 Legend', '⚡ Power Donor'], avatar: 'RK', gradient: 'from-slate-300 to-slate-400' },
    { rank: 3, name: 'Kavya Menon', city: 'Bengaluru', totalDonated: 76000, impactScore: 8900, streak: 9, badges: ['🥉 Veteran', '❤️ Heart of Gold'], avatar: 'KM', gradient: 'from-amber-600 to-orange-500' },
    { rank: 4, name: 'Arjun Sharma', city: 'Chennai', totalDonated: 54000, impactScore: 6800, streak: 7, badges: ['🌟 Star Donor', '🎯 Focused'], avatar: 'AS', gradient: 'from-violet-500 to-purple-600' },
    { rank: 5, name: 'Priya Verma', city: 'Pune', totalDonated: 42000, impactScore: 5400, streak: 5, badges: ['💚 Green Soul'], avatar: 'PV', gradient: 'from-emerald-500 to-teal-600' },
    { rank: 6, name: 'Vikram Nair', city: 'Hyderabad', totalDonated: 38000, impactScore: 4700, streak: 4, badges: ['🌊 Consistent'], avatar: 'VN', gradient: 'from-sky-500 to-blue-600' },
    { rank: 7, name: 'Ananya Iyer', city: 'Kolkata', totalDonated: 31000, impactScore: 3900, streak: 3, badges: ['🌷 New Champion'], avatar: 'AI', gradient: 'from-rose-500 to-pink-600' },
    { rank: 8, name: 'Deepa Rao', city: 'Jaipur', totalDonated: 27500, impactScore: 3200, streak: 6, badges: ['🔥 Rising Star'], avatar: 'DR', gradient: 'from-orange-500 to-red-500' },
    { rank: 9, name: 'Aditya Gupta', city: 'Surat', totalDonated: 22000, impactScore: 2600, streak: 2, badges: ['🌱 Growing'], avatar: 'AG', gradient: 'from-lime-500 to-green-600' },
    { rank: 10, name: 'Meera Singh', city: 'Nagpur', totalDonated: 18000, impactScore: 2100, streak: 2, badges: ['✨ Promising'], avatar: 'MS', gradient: 'from-cyan-500 to-teal-500' },
];

const RANK_ICONS = [
    <Crown className="w-5 h-5 text-yellow-400" />,
    <Medal className="w-5 h-5 text-slate-300" />,
    <Award className="w-5 h-5 text-amber-600" />,
];

const LeaderboardTab: React.FC = () => {
    const totalImpact = LEADERBOARD.reduce((s, e) => s + e.totalDonated, 0);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-3xl">

            {/* Hero */}
            <div className="bg-gradient-to-r from-yellow-900/40 via-amber-900/30 to-slate-800/40 border border-yellow-800/30 rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-1">
                    <Trophy className="w-6 h-6 text-yellow-400" /> Donor Leaderboard
                </h2>
                <p className="text-slate-400 text-sm">Top contributors this year — ranked by total impact score</p>
                <div className="flex gap-6 mt-4">
                    <div>
                        <p className="text-yellow-400 text-2xl font-black">₹{(totalImpact / 100000).toFixed(1)}L+</p>
                        <p className="text-slate-500 text-xs">Total raised by top 10</p>
                    </div>
                    <div>
                        <p className="text-emerald-400 text-2xl font-black">{LEADERBOARD.length}</p>
                        <p className="text-slate-500 text-xs">Elite donors</p>
                    </div>
                    <div>
                        <p className="text-rose-400 text-2xl font-black">3,240</p>
                        <p className="text-slate-500 text-xs">Children impacted</p>
                    </div>
                </div>
            </div>

            {/* Top 3 podium */}
            <div className="grid grid-cols-3 gap-3">
                {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((entry, podiumIdx) => {
                    const heights = ['h-28', 'h-36', 'h-24'];
                    const labels = ['2nd', '1st', '3rd'];
                    return (
                        <motion.div
                            key={entry.rank}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: podiumIdx * 0.1 }}
                            className="flex flex-col items-center"
                        >
                            <div className={`w-14 h-14 bg-gradient-to-br ${entry.gradient} rounded-full flex items-center justify-center text-white font-black text-lg mb-2 border-2 border-white/20 shadow-xl`}>
                                {entry.avatar}
                            </div>
                            <p className="text-white text-xs font-bold text-center leading-tight">{entry.name.split(' ')[0]}</p>
                            <p className="text-slate-500 text-xs">{entry.city}</p>
                            <div className={`w-full ${heights[podiumIdx]} mt-2 rounded-t-xl flex flex-col items-center justify-center gap-1 ${podiumIdx === 1 ? 'bg-gradient-to-b from-yellow-500/30 to-yellow-600/10 border border-yellow-500/30' : podiumIdx === 0 ? 'bg-gradient-to-b from-slate-400/20 to-slate-500/10 border border-slate-500/30' : 'bg-gradient-to-b from-amber-600/20 to-amber-700/10 border border-amber-600/30'}`}>
                                {RANK_ICONS[entry.rank - 1]}
                                <p className="text-white font-black text-sm">{labels[podiumIdx]}</p>
                                <p className="text-emerald-400 text-xs font-bold">₹{(entry.totalDonated / 1000).toFixed(0)}K</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Full list */}
            <div className="space-y-2">
                {LEADERBOARD.map((entry, i) => (
                    <motion.div
                        key={entry.rank}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className={`bg-slate-800/60 border rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-all ${entry.rank <= 3 ? 'border-yellow-700/30' : 'border-slate-700/40'
                            }`}
                    >
                        {/* Rank */}
                        <div className="w-10 text-center flex-shrink-0">
                            {entry.rank <= 3
                                ? RANK_ICONS[entry.rank - 1]
                                : <span className="text-slate-500 font-bold text-sm">#{entry.rank}</span>}
                        </div>

                        {/* Avatar */}
                        <div className={`w-10 h-10 bg-gradient-to-br ${entry.gradient} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                            {entry.avatar}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="text-white font-semibold text-sm">{entry.name}</p>
                                <span className="text-slate-500 text-xs">{entry.city}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {entry.badges.map(b => (
                                    <span key={b} className="text-xs bg-slate-700/60 text-slate-400 px-2 py-0.5 rounded-full">{b}</span>
                                ))}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="text-right flex-shrink-0 space-y-1">
                            <p className="text-emerald-400 font-black text-base">₹{(entry.totalDonated / 1000).toFixed(0)}K</p>
                            <div className="flex items-center justify-end gap-3 text-xs text-slate-400">
                                <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-400" />{entry.impactScore.toLocaleString()}</span>
                                <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-orange-400" />{entry.streak}mo</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <p className="text-center text-slate-600 text-xs">Rankings update daily · All donor names anonymized with consent</p>
        </motion.div>
    );
};

export default LeaderboardTab;
