import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Phone, CheckCircle, X, Copy, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import type { SmsMessage } from '../utils/smsService';

interface SmsReceiptProps {
    message: SmsMessage | null;
    onClose: () => void;
}

/* ── Animated phone mockup that "receives" the SMS ── */
const PhoneMockup: React.FC<{ sms: SmsMessage }> = ({ sms }) => {
    const [typeIdx, setTypeIdx] = useState(0);

    useEffect(() => {
        if (typeIdx >= sms.body.length) return;
        const t = setTimeout(() => setTypeIdx(i => i + 1), 14);
        return () => clearTimeout(t);
    }, [typeIdx, sms.body.length]);

    return (
        <div className="mx-auto w-56 bg-slate-950 rounded-[2rem] border-4 border-slate-700 shadow-2xl shadow-black/60 overflow-hidden">
            {/* Status bar */}
            <div className="bg-slate-900 px-4 py-1.5 flex items-center justify-between">
                <span className="text-white text-xs font-semibold">9:41</span>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-1.5 bg-emerald-400 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                </div>
            </div>
            {/* SMS notification */}
            <div className="bg-slate-800 m-2 rounded-2xl p-3">
                <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                        <p className="text-white text-xs font-bold">Impact Hub</p>
                        <p className="text-slate-400 text-[10px]">now</p>
                    </div>
                </div>
                <p className="text-slate-300 text-[10px] leading-relaxed">
                    {sms.body.slice(0, typeIdx)}
                    {typeIdx < sms.body.length && <span className="animate-pulse">|</span>}
                </p>
            </div>
            {/* Home indicator */}
            <div className="flex justify-center py-2">
                <div className="w-20 h-1 bg-slate-600 rounded-full" />
            </div>
        </div>
    );
};

/* ── Transaction Receipt Card ── */
const ReceiptCard: React.FC<{ sms: SmsMessage }> = ({ sms }) => {
    const [copied, setCopied] = useState(false);

    const copyTxn = () => {
        navigator.clipboard.writeText(sms.id).catch(() => { });
        setCopied(true);
        toast.success('Transaction ID copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl overflow-hidden">
            {/* Receipt header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-4">
                <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-white" />
                    <div>
                        <p className="text-white font-bold text-sm">Payment Confirmed</p>
                        <p className="text-emerald-100 text-xs">SMS receipt sent to your registered number</p>
                    </div>
                </div>
            </div>

            {/* Receipt rows */}
            <div className="px-5 py-4 space-y-3 text-sm">
                <Row label="Amount Paid" value={`₹${sms.amount?.toLocaleString()}`} highlight />
                <Row label="Paid To" value={sms.destination ?? '—'} />
                <Row label="SMS Sent To" value={sms.to} icon={<Phone className="w-3.5 h-3.5 text-slate-400" />} />
                <Row label="Date & Time" value={sms.timestamp.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })} icon={<Clock className="w-3.5 h-3.5 text-slate-400" />} />

                {/* Transaction ID */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                    <div>
                        <p className="text-slate-400 text-xs">Transaction ID</p>
                        <p className="text-white font-mono text-xs mt-0.5">{sms.id}</p>
                    </div>
                    <button
                        onClick={copyTxn}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg transition text-xs text-slate-300"
                    >
                        <Copy className="w-3 h-3" />
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const Row: React.FC<{ label: string; value: string; highlight?: boolean; icon?: React.ReactNode }> = ({ label, value, highlight, icon }) => (
    <div className="flex items-center justify-between">
        <span className="text-slate-400 text-xs flex items-center gap-1">{icon}{label}</span>
        <span className={`text-xs font-semibold ${highlight ? 'text-emerald-400 text-base' : 'text-white'}`}>{value}</span>
    </div>
);

/* ── Main Modal ── */
const SmsReceiptModal: React.FC<SmsReceiptProps> = ({ message, onClose }) => {
    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.88, y: 40, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.88, y: 40, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-lg shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-800">
                            <div className="flex items-center gap-2">
                                <motion.div
                                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
                                    className="w-9 h-9 bg-emerald-500/20 rounded-xl flex items-center justify-center"
                                >
                                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                                </motion.div>
                                <div>
                                    <h3 className="text-white font-bold text-base">SMS Sent! 📱</h3>
                                    <p className="text-slate-400 text-xs">Confirmation delivered to your phone</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="p-6 space-y-5">
                            {/* Phone animation */}
                            <PhoneMockup sms={message} />

                            {/* Receipt */}
                            <ReceiptCard sms={message} />

                            {/* CTA */}
                            <motion.button
                                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                onClick={onClose}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-emerald-500/30 transition"
                            >
                                ✅ Great, Thanks!
                            </motion.button>

                            <p className="text-center text-xs text-slate-500">
                                SMS delivered to <span className="text-slate-400 font-mono">{message.to}</span>
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SmsReceiptModal;
