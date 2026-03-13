import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplets, BookOpen, Stethoscope, Home, Users, Utensils, Zap } from 'lucide-react';

interface ImpactItem {
    icon: React.ReactNode;
    label: string;
    unitCost: number;          // cost per unit in ₹
    unit: string;              // e.g. "child", "family", "meal"
    verb: string;              // e.g. "feeds", "educates"
    color: string;
    bg: string;
}

const IMPACTS: ImpactItem[] = [
    { icon: <Utensils className="w-5 h-5" />, label: 'School Meals', unitCost: 15, unit: 'meals', verb: 'provides', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
    { icon: <BookOpen className="w-5 h-5" />, label: 'Education', unitCost: 450, unit: 'school days', verb: 'funds', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: <Droplets className="w-5 h-5" />, label: 'Clean Water', unitCost: 80, unit: 'days of water', verb: 'delivers', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
    { icon: <Stethoscope className="w-5 h-5" />, label: 'Healthcare', unitCost: 250, unit: 'checkups', verb: 'funds', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20' },
    { icon: <Home className="w-5 h-5" />, label: 'Child Shelter', unitCost: 1200, unit: 'days of shelter', verb: 'provides', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
    { icon: <Users className="w-5 h-5" />, label: 'Vocational Training', unitCost: 3500, unit: 'training days', verb: 'sponsors', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { icon: <Zap className="w-5 h-5" />, label: 'Solar Lights', unitCost: 800, unit: 'homes lit', verb: 'lights up', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { icon: <Heart className="w-5 h-5" />, label: 'Child Sponsorship', unitCost: 2500, unit: 'months', verb: 'sponsors a child for', color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
];

const PRESETS = [100, 500, 1000, 2500, 5000, 10000, 25000];

const ImpactCalculatorTab: React.FC = () => {
    const [amount, setAmount] = useState(1000);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-800/40 border border-emerald-800/30 rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-1">
                    <Zap className="w-6 h-6 text-emerald-400" /> Impact Calculator
                </h2>
                <p className="text-slate-400 text-sm">See exactly what your donation achieves. Every rupee counted.</p>
            </div>

            {/* Slider */}
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <label className="text-white font-semibold">Your Donation Amount</label>
                    <motion.div
                        key={amount}
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="text-3xl font-black text-emerald-400"
                    >
                        ₹{amount.toLocaleString()}
                    </motion.div>
                </div>

                <input
                    type="range"
                    min={50}
                    max={50000}
                    step={50}
                    value={amount}
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>₹50</span><span>₹50,000</span>
                </div>

                {/* Preset buttons */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {PRESETS.map(p => (
                        <button
                            key={p}
                            onClick={() => setAmount(p)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${amount === p
                                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                                    : 'bg-slate-700/40 border-slate-600/40 text-slate-400 hover:border-slate-500'
                                }`}
                        >
                            ₹{p.toLocaleString()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Impact cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {IMPACTS.map((item, i) => {
                    const units = Math.floor(amount / item.unitCost);
                    const isZero = units === 0;
                    return (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`${item.bg} border rounded-2xl p-4 ${isZero ? 'opacity-40' : ''}`}
                        >
                            <div className={`${item.color} mb-3`}>{item.icon}</div>
                            <motion.div
                                key={units}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className={`text-4xl font-black ${item.color} mb-1`}
                            >
                                {isZero ? '—' : units.toLocaleString()}
                            </motion.div>
                            <p className="text-white text-xs font-semibold">{item.unit}</p>
                            <p className="text-slate-400 text-xs mt-1">{item.verb} <span className="text-white">{item.label.toLowerCase()}</span></p>
                            {!isZero && (
                                <p className="text-slate-500 text-xs mt-2">@ ₹{item.unitCost}/unit</p>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Summary card */}
            <div className="bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 rounded-2xl p-5">
                <p className="text-emerald-300 font-bold text-base mb-1">
                    ₹{amount.toLocaleString()} can make a massive difference
                </p>
                <p className="text-slate-400 text-sm">
                    This amount could feed <span className="text-white font-bold">{Math.floor(amount / 15)} children</span> for a day,
                    fund <span className="text-white font-bold">{Math.floor(amount / 450)} school days</span>,
                    or sponsor a child's care for <span className="text-white font-bold">{Math.floor(amount / 2500)} months</span>.
                </p>
            </div>
        </motion.div>
    );
};

export default ImpactCalculatorTab;
