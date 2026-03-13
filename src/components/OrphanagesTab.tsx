import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home, Heart, Users, MapPin, Phone, Mail, Star,
    ChevronRight, X, Gift, TrendingUp, CheckCircle, Clock
} from 'lucide-react';
import toast from 'react-hot-toast';
import SmsReceiptModal from './SmsReceiptModal';
import { sendDonationSms, type SmsMessage } from '../utils/smsService';

/* ─── Types ─── */
interface Orphanage {
    id: string;
    name: string;
    location: string;
    city: string;
    children: number;
    capacity: number;
    established: number;
    rating: number;
    needs: string[];
    description: string;
    phone: string;
    email: string;
    totalRaised: number;
    goal: number;
    image: string; // gradient class
    urgent: boolean;
    recentDonors: number;
}

/* ─── Data ─── */
const orphanages: Orphanage[] = [
    {
        id: '1',
        name: 'Bal Seva Griha',
        location: '14, Gandhi Nagar, Sector 5',
        city: 'Delhi',
        children: 84,
        capacity: 100,
        established: 2003,
        rating: 4.8,
        needs: ['Winter Clothes', 'Books', 'Food Supplies', 'Medical Aid'],
        description: 'A government-recognized home caring for 84 children aged 3–17. Focuses on education, skill training and emotional wellness.',
        phone: '+91 98100 12345',
        email: 'balsevagrih@ngo.org',
        totalRaised: 320000,
        goal: 500000,
        image: 'from-rose-500 to-pink-600',
        urgent: true,
        recentDonors: 127,
    },
    {
        id: '2',
        name: 'Shanti Nivas Children Home',
        location: 'Plot 7, Anand Colony',
        city: 'Mumbai',
        children: 56,
        capacity: 80,
        established: 1998,
        rating: 4.6,
        needs: ['Tuition Support', 'Sanitation Kits', 'Nutrition Supplements'],
        description: 'Since 1998, Shanti Nivas has provided a safe refuge for underprivileged children with a focus on holistic development.',
        phone: '+91 97234 56789',
        email: 'shantinivas@care.org',
        totalRaised: 180000,
        goal: 350000,
        image: 'from-violet-500 to-purple-600',
        urgent: false,
        recentDonors: 89,
    },
    {
        id: '3',
        name: 'Little Stars Orphanage',
        location: '22, MG Road, Jubilee Hills',
        city: 'Hyderabad',
        children: 120,
        capacity: 130,
        established: 2010,
        rating: 4.9,
        needs: ['Computers', 'Sports Equipment', 'Art Supplies', 'Vocational Tools'],
        description: 'One of the largest child care centers in Telangana with a strong focus on digital literacy and vocational training programs.',
        phone: '+91 98765 43210',
        email: 'littlestars@hope.in',
        totalRaised: 610000,
        goal: 800000,
        image: 'from-amber-500 to-orange-500',
        urgent: false,
        recentDonors: 214,
    },
    {
        id: '4',
        name: 'Aasha Kiran Shelter',
        location: '5, New Colony, Rajajinagar',
        city: 'Bengaluru',
        children: 41,
        capacity: 60,
        established: 2015,
        rating: 4.7,
        needs: ['Baby Food', 'Diapers', 'Cribs', 'Medical Checkups'],
        description: 'Specializes in caring for infants and toddlers (0–6 years) with dedicated nursing staff and pediatric support.',
        phone: '+91 80 2345 6789',
        email: 'aashakiran@ngo.in',
        totalRaised: 95000,
        goal: 250000,
        image: 'from-teal-500 to-cyan-500',
        urgent: true,
        recentDonors: 53,
    },
    {
        id: '5',
        name: 'Hope Bridge Foundation',
        location: 'NH-44 Service Road, Sector 8',
        city: 'Chennai',
        children: 70,
        capacity: 90,
        established: 2007,
        rating: 4.5,
        needs: ['Uniform Sets', 'School Bags', 'Library Books', 'Counselors'],
        description: 'Empowers children through access to quality education and mental health support with regular follow-ups post-adoption.',
        phone: '+91 44 5678 9012',
        email: 'hopebridge@social.org',
        totalRaised: 440000,
        goal: 600000,
        image: 'from-blue-500 to-indigo-600',
        urgent: false,
        recentDonors: 171,
    },
];

/* ─── Quick stat card ─── */
const MiniStat: React.FC<{ icon: React.ComponentType<{ className?: string }>; label: string; value: string | number; color: string }> = ({ icon: Icon, label, value, color }) => (
    <div className="flex items-center gap-2 bg-slate-700/40 rounded-xl px-4 py-3">
        <Icon className={`w-4 h-4 ${color}`} />
        <div>
            <p className="text-xs text-slate-400">{label}</p>
            <p className="text-sm font-bold text-white">{value}</p>
        </div>
    </div>
);

/* ─── Detail Modal ─── */
const OrphanageModal: React.FC<{ orphanage: Orphanage; onClose: () => void; onDonate: (id: string, amount: number) => void }> = ({ orphanage, onClose, onDonate }) => {
    const [amount, setAmount] = useState('');
    const [processing, setProcessing] = useState(false);
    const pct = Math.min(Math.round((orphanage.totalRaised / orphanage.goal) * 100), 100);

    const handleDonate = () => {
        const n = Number(amount);
        if (!amount || isNaN(n) || n <= 0) { toast.error('Enter a valid donation amount'); return; }
        setProcessing(true);
        setTimeout(() => {
            onDonate(orphanage.id, n);
            setProcessing(false);
            onClose();
        }, 1800);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Header banner */}
                <div className={`bg-gradient-to-r ${orphanage.image} p-8 rounded-t-3xl relative`}>
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black/30 p-1.5 rounded-full text-white hover:bg-black/50 transition"><X className="w-4 h-4" /></button>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur">
                            <Home className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">{orphanage.name}</h2>
                            <p className="text-white/80 text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{orphanage.city}</p>
                        </div>
                    </div>
                    {orphanage.urgent && (
                        <span className="inline-flex items-center gap-1 bg-red-500/80 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                            🚨 Urgent Need
                        </span>
                    )}
                </div>

                <div className="p-6 space-y-6">
                    {/* Stats row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <MiniStat icon={Users} label="Children" value={orphanage.children} color="text-rose-400" />
                        <MiniStat icon={Star} label="Rating" value={`${orphanage.rating}/5`} color="text-amber-400" />
                        <MiniStat icon={Clock} label="Est." value={orphanage.established} color="text-blue-400" />
                        <MiniStat icon={Heart} label="Donors" value={orphanage.recentDonors} color="text-pink-400" />
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-white font-semibold mb-2">About</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{orphanage.description}</p>
                    </div>

                    {/* Needs */}
                    <div>
                        <h3 className="text-white font-semibold mb-2">Current Needs</h3>
                        <div className="flex flex-wrap gap-2">
                            {orphanage.needs.map(n => (
                                <span key={n} className="px-3 py-1 bg-slate-700/60 border border-slate-600/50 rounded-full text-xs text-slate-300">
                                    {n}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Funding progress */}
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">₹{orphanage.totalRaised.toLocaleString()} raised</span>
                            <span className="text-slate-400">Goal: ₹{orphanage.goal.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }}
                                className={`bg-gradient-to-r ${orphanage.image} h-full rounded-full`} />
                        </div>
                        <p className="text-right text-xs text-slate-500 mt-1">{pct}% funded</p>
                    </div>

                    {/* Contact */}
                    <div className="grid sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-slate-400 text-sm"><Phone className="w-4 h-4 text-slate-500" />{orphanage.phone}</div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm"><Mail className="w-4 h-4 text-slate-500" />{orphanage.email}</div>
                    </div>

                    {/* Donate */}
                    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
                        <h3 className="text-white font-semibold mb-3 flex items-center gap-2"><Gift className="w-4 h-4 text-rose-400" /> Make a Donation</h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {[500, 1000, 2000, 5000].map(a => (
                                <button key={a} onClick={() => setAmount(String(a))}
                                    className={`px-3 py-1.5 rounded-lg text-sm border transition ${amount === String(a) ? 'bg-rose-500/20 border-rose-500/50 text-rose-300' : 'bg-slate-700/40 border-slate-600/40 text-slate-300 hover:border-slate-500'}`}>
                                    ₹{a.toLocaleString()}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number" value={amount} onChange={e => setAmount(e.target.value)}
                            placeholder="Custom amount (₹)"
                            className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500/30 text-sm mb-3"
                        />
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            onClick={handleDonate} disabled={processing}
                            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-rose-500/30 transition disabled:opacity-50 text-sm"
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing…
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2"><Heart className="w-4 h-4" /> Donate to {orphanage.name}</span>
                            )}
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

/* ─── Main Component ─── */
const OrphanagesTab: React.FC<{ donorPhone?: string; donorName?: string }> = ({ donorPhone = '', donorName = 'Donor' }) => {
    const [selected, setSelected] = useState<Orphanage | null>(null);
    const [filter, setFilter] = useState<'all' | 'urgent'>('all');
    const [donations, setDonations] = useState<Record<string, number>>({});
    const [smsReceipt, setSmsReceipt] = useState<SmsMessage | null>(null);

    const filtered = filter === 'urgent' ? orphanages.filter(o => o.urgent) : orphanages;

    const handleDonate = async (id: string, amount: number) => {
        const o = orphanages.find(x => x.id === id)!;
        setDonations(d => ({ ...d, [id]: (d[id] || 0) + amount }));
        toast.success(`❤️ Donated ₹${amount.toLocaleString()} to ${o.name}!`);
        toast('Your generosity changes lives 🌟', { icon: '🙏', duration: 3500 });

        /* ── Send REAL SMS via backend ── */
        if (donorPhone) {
            try {
                const receipt = await sendDonationSms({
                    phone: donorPhone,
                    donorName,
                    amount,
                    destination: o.name,
                    type: 'donation',
                });
                setSmsReceipt(receipt);
            } catch {
                toast.error('📵 SMS could not be delivered. Check server/.env config.', { duration: 5000 });
            }
        } else {
            toast('No phone number on file — go to Profile to add one', { icon: '📱', duration: 4000 });
        }
    };

    const totalDonated = Object.values(donations).reduce((s, v) => s + v, 0);
    const childrenHelped = orphanages.reduce((s, o) => s + o.children, 0);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            {/* Hero banner */}
            <div className="bg-gradient-to-r from-rose-900/40 via-pink-900/30 to-slate-800/40 border border-rose-800/30 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Home className="w-6 h-6 text-rose-400" /> Orphanages & Child Homes
                        </h2>
                        <p className="text-slate-400 mt-1 text-sm">Support verified orphanages across India. Every rupee reaches the children directly.</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <p className="text-3xl font-bold text-rose-400">{childrenHelped.toLocaleString()}</p>
                        <p className="text-xs text-slate-400">children across all homes</p>
                    </div>
                </div>
            </div>

            {/* Summary stats */}
            {totalDonated > 0 && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-900/20 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    <div>
                        <p className="text-emerald-300 font-semibold text-sm">Your Contribution This Session</p>
                        <p className="text-emerald-400 text-xl font-bold">₹{totalDonated.toLocaleString()}</p>
                    </div>
                </motion.div>
            )}

            {/* Filters */}
            <div className="flex gap-3">
                {(['all', 'urgent'] as const).map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${filter === f ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' : 'text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white'}`}>
                        {f === 'all' ? '🏠 All Homes' : '🚨 Urgent Only'}
                    </button>
                ))}
                <span className="ml-auto text-xs text-slate-500 self-center">{filtered.length} homes listed</span>
            </div>

            {/* Cards grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((o, i) => {
                    const pct = Math.min(Math.round((o.totalRaised / o.goal) * 100), 100);
                    return (
                        <motion.div
                            key={o.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07 }}
                            whileHover={{ y: -4 }}
                            className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-slate-600 transition-all cursor-pointer group"
                            onClick={() => setSelected(o)}
                        >
                            {/* Card top */}
                            <div className={`bg-gradient-to-r ${o.image} p-5 relative`}>
                                {o.urgent && (
                                    <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">URGENT</span>
                                )}
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                                    <Home className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white">{o.name}</h3>
                                <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{o.city}</p>
                            </div>

                            {/* Card body */}
                            <div className="p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm text-slate-300"><span className="font-bold text-white">{o.children}</span> children</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                        <span className="text-sm font-semibold text-amber-400">{o.rating}</span>
                                    </div>
                                </div>

                                <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">{o.description}</p>

                                {/* Needs */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {o.needs.slice(0, 3).map(n => (
                                        <span key={n} className="text-xs bg-slate-700/60 text-slate-400 px-2 py-0.5 rounded-full">{n}</span>
                                    ))}
                                    {o.needs.length > 3 && <span className="text-xs text-slate-500">+{o.needs.length - 3} more</span>}
                                </div>

                                {/* Progress */}
                                <div className="mb-4">
                                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                                        <span>₹{o.totalRaised.toLocaleString()}</span>
                                        <span>{pct}% of ₹{o.goal.toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: i * 0.07 }}
                                            className={`bg-gradient-to-r ${o.image} h-full rounded-full`} />
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    onClick={e => { e.stopPropagation(); setSelected(o); }}
                                    className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${o.image} text-white font-semibold text-sm flex items-center justify-center gap-2 group-hover:shadow-lg transition`}
                                >
                                    <Heart className="w-4 h-4" /> Donate & View Details <ChevronRight className="w-3.5 h-3.5" />
                                </motion.button>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Impact note */}
            <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 flex items-start gap-4">
                <TrendingUp className="w-8 h-8 text-rose-400 flex-shrink-0 mt-1" />
                <div>
                    <p className="text-white font-semibold mb-1">100% Transparent Giving</p>
                    <p className="text-slate-400 text-sm">Every donation is logged on the Transparency Ledger. You can track exactly how your contribution is utilized by the orphanage in real time.</p>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <OrphanageModal orphanage={selected} onClose={() => setSelected(null)} onDonate={handleDonate} />
                )}
            </AnimatePresence>

            {/* SMS Receipt Modal */}
            <SmsReceiptModal message={smsReceipt} onClose={() => setSmsReceipt(null)} />
        </motion.div>
    );
};

export default OrphanagesTab;
