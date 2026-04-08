import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, TrendingUp, Calendar, Zap, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function DetailModal({ isOpen, onClose, type, data }) {
    const { dark } = useTheme();

    const getContent = () => {
        switch (type) {
            case 'SIL Points':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                            <TrendingUp className="w-8 h-8 text-indigo-500" />
                            <div>
                                <p className="text-2xl font-black text-indigo-500">{data.value} PTS</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total Validated Intelligence</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 px-1">Recent Point Streams</h4>
                            {[
                                { label: 'Social Engagement', pts: '+42', type: 'Bonus' },
                                { label: 'Technical Workshop', pts: '+120', type: 'Core' },
                                { label: 'Daily Streak Match', pts: '+15', type: 'Passive' }
                            ].map((s, i) => (
                                <div key={i} className={`p-4 rounded-xl border flex justify-between items-center ${dark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <div>
                                        <p className="text-sm font-bold tracking-tight uppercase">{s.label}</p>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase">{s.type}</p>
                                    </div>
                                    <span className="text-sm font-black text-emerald-500">{s.pts}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Flame Streak':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                            <Zap className="w-8 h-8 text-emerald-500" />
                            <div>
                                <p className="text-2xl font-black text-emerald-500">{data.value} DAYS</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Persistent Activity Streak</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-7 gap-2 p-4 rounded-2xl border border-dashed border-slate-700">
                            {[...Array(28)].map((_, i) => (
                                <div key={i} className={`aspect-square rounded-lg ${i < data.value ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20' : 'bg-slate-800/30'}`} />
                            ))}
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 italic text-center uppercase tracking-widest">
                            Log activity within 48h to maintain your 1.2x multiplier.
                        </p>
                    </div>
                );
            case 'SIL Tier':
                return (
                    <div className="space-y-6">
                        <div className="text-center p-8 rounded-3xl bg-indigo-500 shadow-2xl shadow-indigo-500/20">
                            <span className="text-7xl drop-shadow-xl">{data.icon}</span>
                            <h4 className="text-3xl font-black text-white uppercase tracking-tighter mt-4">{data.value}</h4>
                            <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.3em]">Tier Authenticated</p>
                        </div>
                        <div className="space-y-4">
                            {[
                                { title: 'Lounge Access', status: 'Unlocked', color: 'text-emerald-500' },
                                { title: 'Priority Registration', status: 'Unlocked', color: 'text-emerald-500' },
                                { title: 'Admin Override Key', status: 'Locked (Gold required)', color: 'text-slate-500' }
                            ].map((p, i) => (
                                <div key={i} className={`p-4 rounded-xl border flex justify-between items-center ${dark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <span className="text-[10px] font-black uppercase tracking-widest">{p.title}</span>
                                    <span className={`text-[10px] font-black uppercase ${p.color}`}>{p.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Current Level':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                            <Award className="w-8 h-8 text-amber-500" />
                            <div>
                                <p className="text-2xl font-black text-amber-500">LEVEL {data.value}</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Ecosystem Standing</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black uppercase text-slate-500">Next Evolution</span>
                                <span className="text-sm font-black text-amber-500">84%</span>
                            </div>
                            <div className="h-3 rounded-full bg-slate-800/50 overflow-hidden p-0.5">
                                <div className="h-full w-[84%] bg-amber-500 rounded-full shadow-lg shadow-amber-500/20" />
                            </div>
                            <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-tighter">
                                Complete 2 more Technical certifications to reach Level {data.value + 1}.
                            </p>
                        </div>
                    </div>
                );
            default:
                return <div>Details not found.</div>;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#0a0c10]/80 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className={`relative w-full max-w-md p-8 rounded-[2.5rem] border shadow-2xl overflow-hidden ${dark ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}
                    >
                        {/* Static Orbs for depth */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/10 blur-[80px]" />
                        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 blur-[80px]" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg">
                                        <Info className="w-4 h-4 text-white" />
                                    </div>
                                    <h3 className="text-lg font-black uppercase tracking-tight">{type} Intelligence</h3>
                                </div>
                                <button
                                    onClick={onClose}
                                    className={`p-2 rounded-xl transition-all ${dark ? 'bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white' : 'bg-slate-100 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600'}`}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="max-h-[70vh] overflow-y-auto pr-2 scrollbar-none">
                                {getContent()}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
