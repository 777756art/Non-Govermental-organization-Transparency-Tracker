import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar, MapPin, Users, Clock, Star, Tag,
    ChevronRight, X, Ticket, Heart, Music,
    Sparkles, Gift, CheckCircle, Filter, Search
} from 'lucide-react';
import toast from 'react-hot-toast';
import SmsReceiptModal from './SmsReceiptModal';
import { sendDonationSms, type SmsMessage } from '../utils/smsService';

/* ─── Types ─── */
type FestCategory = 'Cultural' | 'Religious' | 'Music' | 'Food' | 'Charity' | 'Sports';

interface Festival {
    id: string;
    name: string;
    city: string;
    venue: string;
    date: string;
    endDate?: string;
    time: string;
    category: FestCategory;
    description: string;
    attendees: number;
    maxAttendees: number;
    entryFee: number | 'Free';
    charityTie?: string;
    charityPercent?: number;
    rating: number;
    organizer: string;
    highlights: string[];
    gradient: string;
    emoji: string;
    daysLeft: number;
    isRegistered?: boolean;
}

/* ─── Data ─── */
const festivals: Festival[] = [
    {
        id: '1',
        name: 'Holi Rangotsav 2026',
        city: 'Delhi',
        venue: 'Jawaharlal Nehru Stadium, Gate 3',
        date: 'March 14, 2026',
        time: '10:00 AM – 06:00 PM',
        category: 'Cultural',
        description: 'The grandest Holi celebration in North India! Join thousands in an ocean of colors with live folk music, dhol beats, and authentic street food stalls.',
        attendees: 4200,
        maxAttendees: 6000,
        entryFee: 299,
        charityTie: 'Bal Seva Griha Orphanage',
        charityPercent: 15,
        rating: 4.9,
        organizer: 'Delhi Cultural Society',
        highlights: ['Color Zones', 'Live Dhol', 'Food Fair', 'Street Play', 'Photo Booths'],
        gradient: 'from-pink-500 via-rose-500 to-orange-500',
        emoji: '🌈',
        daysLeft: 15,
    },
    {
        id: '2',
        name: 'Chennai Sangeetha Utsav',
        city: 'Chennai',
        venue: 'Music Academy, TTK Road',
        date: 'March 18–22, 2026',
        endDate: 'March 22, 2026',
        time: '06:30 PM – 10:00 PM',
        category: 'Music',
        description: 'A 5-day classical Carnatic music festival featuring the finest vocalists and instrumentalists from across South India.',
        attendees: 1800,
        maxAttendees: 2500,
        entryFee: 150,
        charityTie: 'Hope Bridge Foundation',
        charityPercent: 20,
        rating: 4.8,
        organizer: 'Music Academy Trust',
        highlights: ['Carnatic Vocals', 'Veena Recital', 'Mridangam Workshop', 'Young Talent Night'],
        gradient: 'from-violet-500 to-indigo-600',
        emoji: '🎶',
        daysLeft: 19,
    },
    {
        id: '3',
        name: 'Bengaluru Food Fiesta',
        city: 'Bengaluru',
        venue: 'UB City Courtyard',
        date: 'March 22–23, 2026',
        time: '12:00 PM – 11:00 PM',
        category: 'Food',
        description: 'A two-day gourmet paradise with 100+ food stalls, celebrity chef cook-offs, and craft beverages. Every ticket sold funds mid-day meals for 10 children.',
        attendees: 7500,
        maxAttendees: 10000,
        entryFee: 499,
        charityTie: 'Aasha Kiran Shelter',
        charityPercent: 10,
        rating: 4.7,
        organizer: 'Foodie Bengaluru Foundation',
        highlights: ['100+ Stalls', 'Chef Cook-off', 'Dessert Zone', 'Live Cooking Demo', 'Kids Corner'],
        gradient: 'from-amber-500 to-orange-600',
        emoji: '🍱',
        daysLeft: 23,
    },
    {
        id: '4',
        name: 'Mumbai Charity Run 2026',
        city: 'Mumbai',
        venue: 'Marine Drive – Nariman Point',
        date: 'March 29, 2026',
        time: '06:00 AM – 10:00 AM',
        category: 'Sports',
        description: 'Run for a cause! A 5K / 10K / 21K marathon where 100% of registration fees go directly to underprivileged children\'s education in Mumbai slums.',
        attendees: 3100,
        maxAttendees: 5000,
        entryFee: 599,
        charityTie: 'Shanti Nivas Children Home',
        charityPercent: 100,
        rating: 4.9,
        organizer: 'Mumbai Marathon Trust',
        highlights: ['5K / 10K / 21K Routes', 'Medals', 'Finisher T-shirts', 'Refreshment Stations', 'Live Band'],
        gradient: 'from-emerald-500 to-teal-600',
        emoji: '🏃',
        daysLeft: 30,
    },
    {
        id: '5',
        name: 'Hyderabad Diwali Mela',
        city: 'Hyderabad',
        venue: 'Lumbini Park, Tank Bund',
        date: 'October 20–21, 2026',
        time: '04:00 PM – 11:00 PM',
        category: 'Religious',
        description: 'Experience the magic of Diwali at Lumbini Park with grand fireworks over Hussain Sagar, traditional lamps, rangoli contests, and festive markets.',
        attendees: 12000,
        maxAttendees: 15000,
        entryFee: 'Free',
        charityTie: 'Little Stars Orphanage',
        charityPercent: 100,
        rating: 4.6,
        organizer: 'GHMC Cultural Division',
        highlights: ['Grand Fireworks', 'Rangoli Contest', 'Lamp Festival', 'Cultural Performances', 'Free Entry'],
        gradient: 'from-yellow-500 to-amber-600',
        emoji: '🪔',
        daysLeft: 235,
    },
    {
        id: '6',
        name: 'Kolkata NGO Utsav',
        city: 'Kolkata',
        venue: 'Science City Grounds',
        date: 'April 5–6, 2026',
        time: '10:00 AM – 08:00 PM',
        category: 'Charity',
        description: 'West Bengal\'s largest NGO fair bringing 60+ organizations under one roof. Donate, volunteer, and discover causes that need your support.',
        attendees: 2200,
        maxAttendees: 4000,
        entryFee: 'Free',
        charityPercent: 100,
        rating: 4.8,
        organizer: 'West Bengal NGO Coalition',
        highlights: ['60+ NGO Stalls', 'Donation Drives', 'Volunteer Sign-up', 'Art Exhibition', 'Panel Talks'],
        gradient: 'from-blue-500 to-cyan-500',
        emoji: '🤝',
        daysLeft: 37,
    },
];

const categoryColors: Record<FestCategory, string> = {
    Cultural: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    Religious: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    Music: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
    Food: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    Charity: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Sports: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
};

const allCategories: FestCategory[] = ['Cultural', 'Religious', 'Music', 'Food', 'Charity', 'Sports'];

/* ─── Festival Detail Modal ─── */
const FestivalModal: React.FC<{ festival: Festival; onClose: () => void; onRegister: (id: string) => void; registered: boolean }> = ({ festival, onClose, onRegister, registered }) => {
    const pct = Math.round((festival.attendees / festival.maxAttendees) * 100);
    const [loading, setLoading] = useState(false);

    const handleRegister = () => {
        setLoading(true);
        setTimeout(() => {
            onRegister(festival.id);
            setLoading(false);
            onClose();
        }, 1600);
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
                {/* Banner */}
                <div className={`bg-gradient-to-br ${festival.gradient} p-8 rounded-t-3xl relative`}>
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black/30 p-1.5 rounded-full text-white hover:bg-black/50 transition"><X className="w-4 h-4" /></button>
                    <div className="text-5xl mb-3">{festival.emoji}</div>
                    <h2 className="text-2xl font-bold text-white">{festival.name}</h2>
                    <p className="text-white/80 text-sm flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" />{festival.venue}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border bg-black/20 text-white border-white/20`}>{festival.category}</span>
                        {festival.charityTie && (
                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-black/20 text-white border border-white/20">
                                ❤️ {festival.charityPercent}% to Charity
                            </span>
                        )}
                    </div>
                </div>

                <div className="p-6 space-y-5">
                    {/* Date / Time / Fee */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="bg-slate-800/60 rounded-xl p-3 text-center">
                            <Calendar className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                            <p className="text-white text-xs font-semibold">{festival.date}</p>
                            <p className="text-slate-500 text-xs">Date</p>
                        </div>
                        <div className="bg-slate-800/60 rounded-xl p-3 text-center">
                            <Clock className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                            <p className="text-white text-xs font-semibold">{festival.time.split('–')[0].trim()}</p>
                            <p className="text-slate-500 text-xs">Starts</p>
                        </div>
                        <div className="bg-slate-800/60 rounded-xl p-3 text-center">
                            <Ticket className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                            <p className="text-white text-xs font-semibold">{festival.entryFee === 'Free' ? 'FREE' : `₹${festival.entryFee}`}</p>
                            <p className="text-slate-500 text-xs">Entry</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-white font-semibold mb-2">About This Event</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{festival.description}</p>
                    </div>

                    {/* Highlights */}
                    <div>
                        <h3 className="text-white font-semibold mb-2">Highlights</h3>
                        <div className="flex flex-wrap gap-2">
                            {festival.highlights.map(h => (
                                <span key={h} className="flex items-center gap-1.5 px-3 py-1 bg-slate-700/60 border border-slate-600/40 rounded-full text-xs text-slate-300">
                                    <Sparkles className="w-3 h-3 text-amber-400" />{h}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Charity tie-in */}
                    {festival.charityTie && (
                        <div className="bg-rose-900/20 border border-rose-500/20 rounded-2xl p-4 flex items-start gap-3">
                            <Heart className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-rose-300 font-semibold text-sm">Charity Partner</p>
                                <p className="text-slate-400 text-sm mt-0.5">{festival.charityPercent}% of all proceeds go directly to <span className="text-white font-medium">{festival.charityTie}</span></p>
                            </div>
                        </div>
                    )}

                    {/* Attendance fill */}
                    <div>
                        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {festival.attendees.toLocaleString()} registered</span>
                            <span>{pct}% filled</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }}
                                className={`bg-gradient-to-r ${festival.gradient} h-full rounded-full`} />
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{(festival.maxAttendees - festival.attendees).toLocaleString()} spots remaining</p>
                    </div>

                    {/* Organizer */}
                    <p className="text-xs text-slate-500 flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Organized by <span className="text-slate-400">{festival.organizer}</span></p>

                    {/* CTA */}
                    {registered ? (
                        <div className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-semibold">
                            <CheckCircle className="w-5 h-5" /> You're registered! See you there 🎉
                        </div>
                    ) : (
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            onClick={handleRegister} disabled={loading}
                            className={`w-full py-3 rounded-xl bg-gradient-to-r ${festival.gradient} text-white font-semibold hover:shadow-xl transition disabled:opacity-60`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Registering…
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    <Ticket className="w-4 h-4" />
                                    {festival.entryFee === 'Free' ? 'Register for Free' : `Register — ₹${festival.entryFee}`}
                                    <ChevronRight className="w-4 h-4" />
                                </span>
                            )}
                        </motion.button>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

/* ─── Main Component ─── */
const NearbyFestivalsTab: React.FC<{ donorPhone?: string; donorName?: string }> = ({ donorPhone = '', donorName = 'Donor' }) => {
    const [selected, setSelected] = useState<Festival | null>(null);
    const [registered, setRegistered] = useState<Set<string>>(new Set());
    const [activeCategory, setActiveCategory] = useState<FestCategory | 'All'>('All');
    const [search, setSearch] = useState('');
    const [smsReceipt, setSmsReceipt] = useState<SmsMessage | null>(null);

    const filtered = festivals.filter(f => {
        const matchCat = activeCategory === 'All' || f.category === activeCategory;
        const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.city.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const handleRegister = async (id: string) => {
        const f = festivals.find(x => x.id === id)!;
        setRegistered(r => { const s = new Set(r); s.add(id); return s; });
        toast.success(`🎉 Registered for ${f.name}!`);
        if (f.charityTie) toast(`❤️ ${f.charityPercent}% goes to ${f.charityTie}`, { icon: '🙏', duration: 4000 });

        /* ── Send REAL SMS via backend ── */
        if (donorPhone) {
            try {
                const fee = f.entryFee === 'Free' ? 0 : (f.entryFee as number);
                const receipt = await sendDonationSms({
                    phone: donorPhone,
                    donorName,
                    amount: fee,
                    destination: f.name,
                    type: 'registration',
                });
                setSmsReceipt(receipt);
            } catch {
                toast.error('📵 SMS could not be delivered. Check server/.env config.', { duration: 5000 });
            }
        } else {
            toast('No phone number on file — go to Profile to add one', { icon: '📱', duration: 4000 });
        }
    };

    const upcoming = festivals.filter(f => f.daysLeft <= 30).length;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            {/* Hero */}
            <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-slate-800/40 border border-violet-800/30 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Music className="w-6 h-6 text-violet-400" /> Nearby Festivals & Events
                        </h2>
                        <p className="text-slate-400 mt-1 text-sm">Discover cultural events, concerts, food fests & charity drives near you. Many support NGO causes!</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <p className="text-3xl font-bold text-violet-400">{upcoming}</p>
                        <p className="text-xs text-slate-400">events in the next 30 days</p>
                    </div>
                </div>
            </div>

            {/* Registered count */}
            {registered.size > 0 && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="bg-violet-900/20 border border-violet-500/20 rounded-2xl p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-violet-400 flex-shrink-0" />
                    <div>
                        <p className="text-violet-300 font-semibold text-sm">You've registered for {registered.size} event{registered.size > 1 ? 's' : ''}</p>
                        <p className="text-violet-400 text-xs">Your participation supports local NGO causes 🌟</p>
                    </div>
                </motion.div>
            )}

            {/* Search + filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search by name or city…"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-800/60 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 text-sm"
                    />
                </div>
                <div className="flex items-center gap-1.5">
                    <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <div className="flex gap-1.5 flex-wrap">
                        <button onClick={() => setActiveCategory('All')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${activeCategory === 'All' ? 'bg-violet-500/20 text-violet-400 border-violet-500/30' : 'text-slate-400 border-slate-700 hover:border-slate-500'}`}>
                            All
                        </button>
                        {allCategories.map(c => (
                            <button key={c} onClick={() => setActiveCategory(c)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${activeCategory === c ? categoryColors[c] : 'text-slate-400 border-slate-700 hover:border-slate-500'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cards */}
            {filtered.length === 0 ? (
                <div className="text-center py-16 text-slate-500">No events found. Try a different filter.</div>
            ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map((f, i) => {
                        const pct = Math.round((f.attendees / f.maxAttendees) * 100);
                        const isReg = registered.has(f.id);
                        return (
                            <motion.div
                                key={f.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07 }}
                                whileHover={{ y: -4 }}
                                className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-slate-600 transition-all cursor-pointer group"
                                onClick={() => setSelected(f)}
                            >
                                {/* Top banner */}
                                <div className={`bg-gradient-to-br ${f.gradient} p-5 relative`}>
                                    {isReg && (
                                        <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> Registered
                                        </span>
                                    )}
                                    {!isReg && f.daysLeft <= 15 && (
                                        <span className="absolute top-3 right-3 bg-red-500/80 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                            {f.daysLeft}d left
                                        </span>
                                    )}
                                    <div className="text-4xl mb-2">{f.emoji}</div>
                                    <h3 className="text-lg font-bold text-white">{f.name}</h3>
                                    <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{f.city}</p>
                                </div>

                                {/* Body */}
                                <div className="p-5">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${categoryColors[f.category]}`}>{f.category}</span>
                                        <div className="flex items-center gap-1">
                                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                            <span className="text-sm font-semibold text-amber-400">{f.rating}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                                        <Calendar className="w-3.5 h-3.5" />{f.date}
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                                        <Clock className="w-3.5 h-3.5" />{f.time}
                                    </div>

                                    <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">{f.description}</p>

                                    {/* Charity badge */}
                                    {f.charityTie && (
                                        <div className="flex items-center gap-1.5 bg-rose-900/20 border border-rose-500/20 rounded-lg px-3 py-1.5 mb-3">
                                            <Gift className="w-3.5 h-3.5 text-rose-400" />
                                            <p className="text-xs text-rose-300"><span className="font-semibold">{f.charityPercent}%</span> → {f.charityTie}</p>
                                        </div>
                                    )}

                                    {/* Attendance */}
                                    <div className="mb-4">
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>{f.attendees.toLocaleString()} going</span>
                                            <span>{pct}% full</span>
                                        </div>
                                        <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: i * 0.07 }}
                                                className={`bg-gradient-to-r ${f.gradient} h-full rounded-full`} />
                                        </div>
                                    </div>

                                    {/* Entry fee + CTA */}
                                    <div className="flex items-center gap-3">
                                        <span className={`text-sm font-bold ${f.entryFee === 'Free' ? 'text-emerald-400' : 'text-white'}`}>
                                            {f.entryFee === 'Free' ? '🆓 Free Entry' : `₹${f.entryFee}`}
                                        </span>
                                        <motion.button
                                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                                            onClick={e => { e.stopPropagation(); setSelected(f); }}
                                            className={`flex-1 py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition ${isReg
                                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                                : `bg-gradient-to-r ${f.gradient} text-white group-hover:shadow-lg`}`}
                                        >
                                            {isReg ? <><CheckCircle className="w-4 h-4" /> Registered</> : <><Ticket className="w-4 h-4" /> Register</>}
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}

            {/* Info note */}
            <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 flex items-start gap-4">
                <Heart className="w-8 h-8 text-violet-400 flex-shrink-0 mt-1" />
                <div>
                    <p className="text-white font-semibold mb-1">Your Participation = Social Impact</p>
                    <p className="text-slate-400 text-sm">All events with a ❤️ charity tag contribute a percentage of their proceeds directly to partnered NGOs and orphanages. Join a festival and make a difference!</p>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <FestivalModal
                        festival={selected}
                        onClose={() => setSelected(null)}
                        onRegister={handleRegister}
                        registered={registered.has(selected.id)}
                    />
                )}
            </AnimatePresence>

            {/* SMS Receipt Modal */}
            <SmsReceiptModal message={smsReceipt} onClose={() => setSmsReceipt(null)} />
        </motion.div>
    );
};

export default NearbyFestivalsTab;
