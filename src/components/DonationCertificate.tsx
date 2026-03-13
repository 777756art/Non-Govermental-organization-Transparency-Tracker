import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Share2, Award, CheckCircle } from 'lucide-react';

interface CertificateProps {
    donorName: string;
    amount: number;
    campaign: string;
    txnId: string;
    date: string;
    onClose: () => void;
}

const DonationCertificate: React.FC<CertificateProps> = ({
    donorName, amount, campaign, txnId, date, onClose,
}) => {
    const certRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => window.print();

    const handleShare = async () => {
        const text = `🎉 I just donated ₹${amount.toLocaleString()} to "${campaign}" on Impact Hub! Join me in making a difference. #ImpactHub #NGO #India`;
        if (navigator.share) {
            await navigator.share({ title: 'My Donation Certificate', text });
        } else {
            await navigator.clipboard.writeText(text);
            alert('Share text copied to clipboard!');
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="w-full max-w-lg"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Action buttons */}
                    <div className="flex justify-between items-center mb-3 px-1">
                        <p className="text-white/70 text-sm">Your Donation Certificate</p>
                        <div className="flex gap-2">
                            <button onClick={handleShare} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-all">
                                <Share2 className="w-3.5 h-3.5" /> Share
                            </button>
                            <button onClick={handlePrint} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs transition-all">
                                <Download className="w-3.5 h-3.5" /> Download
                            </button>
                            <button onClick={onClose} className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Certificate */}
                    <div
                        ref={certRef}
                        className="relative overflow-hidden rounded-2xl bg-white"
                        style={{ aspectRatio: '1.414/1' }}
                    >
                        {/* Background pattern */}
                        <div className="absolute inset-0"
                            style={{
                                backgroundImage: `
                  radial-gradient(circle at 0% 0%, #e8f5e9 0%, transparent 50%),
                  radial-gradient(circle at 100% 100%, #e3f2fd 0%, transparent 50%),
                  repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,128,0,0.03) 20px, rgba(0,128,0,0.03) 21px)
                `,
                            }}
                        />

                        {/* Gold border */}
                        <div className="absolute inset-3 border-2 border-yellow-400/60 rounded-xl pointer-events-none" />
                        <div className="absolute inset-4 border border-yellow-300/30 rounded-xl pointer-events-none" />

                        {/* Corner ornaments */}
                        {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
                            <div key={i} className={`absolute ${pos} w-8 h-8`}>
                                <svg viewBox="0 0 32 32" className="w-full h-full fill-yellow-400/50">
                                    <path d={i === 0 ? 'M0 0 L32 0 L32 4 L4 4 L4 32 L0 32 Z' :
                                        i === 1 ? 'M32 0 L0 0 L0 4 L28 4 L28 32 L32 32 Z' :
                                            i === 2 ? 'M0 32 L32 32 L32 28 L4 28 L4 0 L0 0 Z' :
                                                'M32 32 L0 32 L0 28 L28 28 L28 0 L32 0 Z'} />
                                </svg>
                            </div>
                        ))}

                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col items-center justify-center px-10 py-6 text-center">
                            {/* Header */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                                    <Award className="w-5 h-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="text-emerald-700 font-black text-sm tracking-widest">IMPACT HUB</p>
                                    <p className="text-gray-400 text-xs tracking-wider">TRANSPARENT NGO PLATFORM</p>
                                </div>
                            </div>

                            <p className="text-gray-500 text-xs tracking-[0.3em] uppercase mb-2">Certificate of Donation</p>

                            <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent mb-4" />

                            <p className="text-gray-500 text-xs mb-1">This certifies that</p>

                            <motion.h1
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl font-black text-gray-800 mb-2"
                                style={{ fontFamily: 'Georgia, serif' }}
                            >
                                {donorName}
                            </motion.h1>

                            <p className="text-gray-500 text-xs mb-2">has generously donated</p>

                            <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5, type: 'spring' }}
                                className="text-4xl font-black text-emerald-600 mb-2"
                            >
                                ₹{amount.toLocaleString()}
                            </motion.div>

                            <p className="text-gray-500 text-xs mb-1">towards</p>
                            <p className="text-gray-700 font-bold text-base mb-4 max-w-xs">"{campaign}"</p>

                            <div className="flex items-center gap-2 mb-5">
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                <p className="text-emerald-600 text-xs font-semibold">Verified on Impact Hub Transparency Ledger</p>
                            </div>

                            <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent mb-4" />

                            {/* Footer details */}
                            <div className="flex gap-8 text-center">
                                <div>
                                    <p className="text-gray-400 text-xs">Date</p>
                                    <p className="text-gray-700 text-xs font-bold">{date}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-xs">Txn ID</p>
                                    <p className="text-gray-700 text-xs font-bold font-mono">{txnId.slice(0, 14)}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-xs">Platform</p>
                                    <p className="text-emerald-600 text-xs font-bold">impacthub.ngo</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DonationCertificate;
