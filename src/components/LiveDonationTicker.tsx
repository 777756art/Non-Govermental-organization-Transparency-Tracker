import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, TrendingUp } from 'lucide-react';

const DONORS = [
    { name: 'Priya S.', city: 'Mumbai', amount: 2500, campaign: 'Rural Education Fund' },
    { name: 'Arjun K.', city: 'Delhi', amount: 1000, campaign: 'Bal Seva Griha' },
    { name: 'Meera R.', city: 'Chennai', amount: 5000, campaign: 'Healthcare for All' },
    { name: 'Rohit M.', city: 'Bengaluru', amount: 500, campaign: 'Clean Water Project' },
    { name: 'Sunita P.', city: 'Hyderabad', amount: 10000, campaign: 'Women Empowerment' },
    { name: 'Kavya T.', city: 'Pune', amount: 750, campaign: 'Hope Bridge Shelter' },
    { name: 'Vikram N.', city: 'Jaipur', amount: 3000, campaign: 'Mid-Day Meal Program' },
    { name: 'Ananya B.', city: 'Kolkata', amount: 1500, campaign: 'Shanti Nivas Ashram' },
    { name: 'Rahul G.', city: 'Ahmedabad', amount: 2000, campaign: 'Mumbai Charity Run' },
    { name: 'Deepa L.', city: 'Lucknow', amount: 800, campaign: 'Little Stars Home' },
    { name: 'Aditya C.', city: 'Surat', amount: 4500, campaign: 'Rural Education Fund' },
    { name: 'Pooja V.', city: 'Nagpur', amount: 600, campaign: 'Clean Water Project' },
];

/* Generate a random donation event */
const getRandomDonation = () => {
    const d = DONORS[Math.floor(Math.random() * DONORS.length)];
    const variation = Math.floor(Math.random() * 500) - 250;
    return {
        ...d,
        amount: Math.max(100, d.amount + variation),
        id: Date.now() + Math.random(),
        secondsAgo: Math.floor(Math.random() * 120) + 5,
    };
};

interface TickerItem {
    id: number;
    name: string;
    city: string;
    amount: number;
    campaign: string;
    secondsAgo: number;
}

const LiveDonationTicker: React.FC = () => {
    const [items, setItems] = useState<TickerItem[]>(() => Array.from({ length: 8 }, getRandomDonation));
    const [totalToday] = useState(() => 287450 + Math.floor(Math.random() * 10000));
    const [newFlash, setNewFlash] = useState<TickerItem | null>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const newItem = getRandomDonation();
            setItems(prev => [newItem, ...prev.slice(0, 11)]);
            setNewFlash(newItem);
            setTimeout(() => setNewFlash(null), 3000);
        }, 5000 + Math.random() * 4000);
        return () => clearInterval(interval);
    }, []);

    const trackRef = useRef<HTMLDivElement>(null);

    return (
        <div className="relative bg-slate-950 border-t border-slate-800 overflow-hidden">
            {/* New donation flash popup */}
            <AnimatePresence>
                {newFlash && (
                    <motion.div
                        key={newFlash.id}
                        initial={{ opacity: 0, x: 100, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="absolute top-0 right-4 z-20 bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 font-semibold -translate-y-full mt-[-4px]"
                    >
                        <Heart className="w-3 h-3 fill-white" />
                        {newFlash.name} just donated ₹{newFlash.amount.toLocaleString()}!
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-center">
                {/* LIVE badge */}
                <div className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-emerald-600/20 border-r border-emerald-700/40">
                    <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold whitespace-nowrap">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        LIVE
                    </span>
                </div>

                {/* Scrolling ticker */}
                <div className="flex-1 overflow-hidden">
                    <motion.div
                        ref={trackRef}
                        animate={{ x: [0, -2400] }}
                        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                        className="flex items-center gap-0 whitespace-nowrap py-2"
                    >
                        {[...items, ...items].map((item, i) => (
                            <span key={`${item.id}-${i}`} className="inline-flex items-center gap-1.5 mr-8 text-xs">
                                <Heart className="w-3 h-3 text-rose-400 fill-rose-400 flex-shrink-0" />
                                <span className="text-slate-300 font-medium">{item.name}</span>
                                <span className="text-slate-500">from</span>
                                <span className="text-slate-400">{item.city}</span>
                                <span className="text-slate-500">donated</span>
                                <span className="text-emerald-400 font-bold">₹{item.amount.toLocaleString()}</span>
                                <span className="text-slate-500">to</span>
                                <span className="text-white font-medium">{item.campaign}</span>
                                <span className="text-slate-600 ml-1">•{item.secondsAgo}s ago</span>
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* Today's total */}
                <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 border-l border-slate-700/40">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-xs text-slate-400 whitespace-nowrap">
                        Today: <span className="text-emerald-400 font-bold">₹{totalToday.toLocaleString()}</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LiveDonationTicker;
