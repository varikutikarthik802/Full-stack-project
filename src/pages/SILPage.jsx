import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';
import SILCard from '../components/SILCard';
import Leaderboard from '../components/Leaderboard';
import UserGuide from '../components/UserGuide';
import DetailModal from '../components/DetailModal';
import { 
  Trophy, TrendingUp, Zap, Target, 
  Award, Star, History, Users,
  ChevronRight, Info, AlertCircle, CheckCircle2
} from 'lucide-react';

export default function SILPage() {
    const { dark } = useTheme();
    const { silPoints, tier, level, xpProgress, pointsHistory, leaderboard, TIERS, streak } = useSIL();
    
    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState(null);
    const [modalData, setModalData] = useState({});

    const openDetails = (type, data) => {
        setModalType(type);
        setModalData(data);
        setModalOpen(true);
    };

    // Professional Internal Data: Guidelines & Tips
    const silGuidelines = [
        "Intelligence Levels are recalculated in real-time based on your total cumulative SIL points.",
        "Tier advancement (Bronze → Platinum) unlocks exclusive access to high-impact campus events.",
        "Your rank on the Campus Leaderboard is relative to your department and the global student body.",
        "The Points Timeline provides a transparent log of all validated social intelligence contributions."
    ];

    const silTips = [
        "Consistency is key: Logging activity daily maintains your streak multiplier.",
        "Help others: Mentor roles and leadership positions grant significantly higher point yields."
    ];

    const silContext = "Your Comprehensive Intelligence Profile. Analyze your standing within the campus ecosystem and track your growth trajectory.";

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <header className="mb-12">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 mb-2"
                >
                    <div className="p-2 rounded-lg bg-indigo-500 shadow-lg shadow-indigo-500/20">
                        <Target className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">Analytics Endpoint</span>
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`text-4xl font-black ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}
                >
                    SIL Intelligence
                </motion.h1>
                <p className={`mt-2 text-sm max-w-lg ${dark ? 'text-slate-500' : 'text-slate-500'} italic`}>
                    Quantifying your campus impact through the Social Intelligence Learning framework.
                </p>
            </header>

            {/* Points overview + Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                {/* Main stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`lg:col-span-2 p-10 rounded-[2.5rem] relative overflow-hidden group ${dark
                            ? 'bg-slate-900/40 border border-white/5 shadow-2xl backdrop-blur-xl'
                            : 'bg-white border border-slate-200 shadow-xl shadow-slate-200/50'
                        }`}
                >
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10 group-hover:scale-110 transition-transform duration-700`} />
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 cursor-pointer group/pts" onClick={() => openDetails('SIL Points', { value: silPoints })}>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="w-4 h-4 text-indigo-500" />
                                <span className={`text-[10px] font-black uppercase tracking-widest ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>Cumulative Accumulation</span>
                            </div>
                            <motion.h2
                                key={silPoints}
                                initial={{ scale: 1.1, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className={`text-6xl font-black tracking-tighter transition-colors group-hover/pts:text-indigo-500 ${dark ? 'text-white' : 'text-slate-900'}`}
                            >
                                {silPoints}<span className="text-xl text-slate-500 ml-2">PTS</span>
                            </motion.h2>
                            <div className="flex flex-wrap items-center gap-4 mt-6">
                                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight border ${dark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                                    <Award className="w-3.5 h-3.5 text-amber-500" />
                                    Level {level}
                                </div>
                                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight border ${dark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                                    <Zap className="w-3.5 h-3.5 text-emerald-500" />
                                    {streak} Day Streak
                                </div>
                            </div>
                        </div>

                        {/* Tier badge */}
                        <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className={`text-center p-8 rounded-[2rem] border transition-all ${dark ? 'bg-indigo-500/10 border-indigo-500/20 shadow-lg shadow-indigo-500/10' : 'bg-indigo-50 border-indigo-100 shadow-lg shadow-indigo-500/5'}`}
                        >
                            <span className="text-6xl drop-shadow-2xl">{tier.icon}</span>
                            <p className={`mt-4 text-lg font-black uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>{tier.name}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mt-1">Tier Authenticated</p>
                        </motion.div>
                    </div>

                    {/* XP bar */}
                    <div className="mt-12">
                        <div className="flex justify-between items-end mb-3">
                            <div className="space-y-1">
                                <span className={`text-[10px] font-black uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Level Advancement</span>
                                <div className={`text-xs font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Progress to Level {level + 1}</div>
                            </div>
                            <span className="text-xl font-black text-indigo-500">{xpProgress}%</span>
                        </div>
                        <div className={`h-4 rounded-full overflow-hidden p-1 ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${xpProgress}%` }}
                                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Tier Badges Column */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className={`p-10 rounded-[2.5rem] border shadow-xl ${dark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200'}`}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                            <Star className="w-5 h-5 text-purple-500" />
                        </div>
                        <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Tier Registry</h3>
                    </div>
                    <div className="space-y-4">
                        {TIERS.map((t, i) => (
                                <motion.div
                                    key={t.name}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    onClick={() => openDetails('SIL Tier', { value: t.name, icon: t.icon })}
                                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all border group cursor-pointer hover:border-indigo-500/50 ${silPoints >= t.min
                                            ? dark ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-100'
                                            : dark ? 'bg-white/[0.02] border-white/5 opacity-40' : 'bg-slate-50 border-slate-100 opacity-40'
                                        }`}
                                >
                                    <span className={`text-2xl transition-transform group-hover:scale-110 duration-300 ${silPoints >= t.min ? '' : 'filter grayscale'}`}>{t.icon}</span>
                                    <div className="flex-1">
                                        <p className={`text-xs font-black uppercase tracking-tight transition-colors group-hover:text-indigo-500 ${dark ? 'text-white' : 'text-slate-900'}`}>{t.name}</p>
                                        <p className={`text-[10px] font-bold ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{t.min}+ Threshold</p>
                                    </div>
                                    {silPoints >= t.min && (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    )}
                                </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Leaderboard + History Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Leaderboard */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className={`p-10 rounded-[2.5rem] border shadow-xl flex flex-col ${dark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-slate-200/50'}`}
                >
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                                <Trophy className="w-5 h-5 text-amber-500" />
                            </div>
                            <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Campus Rankings</h3>
                        </div>
                        <div className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${dark ? 'bg-white/5 text-slate-500' : 'bg-slate-100 text-slate-400'}`}>
                            Live Feed
                        </div>
                    </div>
                    <div className="flex-1">
                        <Leaderboard data={leaderboard} highlight={1} />
                    </div>
                </motion.div>

                {/* Timeline History */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`p-10 rounded-[2.5rem] border shadow-xl flex flex-col ${dark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-slate-200/50'}`}
                >
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                                <History className="w-5 h-5 text-indigo-500" />
                            </div>
                            <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Points Timeline</h3>
                        </div>
                        <button className={`p-2 rounded-lg border transition-colors ${dark ? 'bg-white/5 border-white/5 hover:border-indigo-500/50' : 'bg-slate-50 border-slate-100 hover:border-indigo-200'}`}>
                            <Info className="w-4 h-4 text-slate-500" />
                        </button>
                    </div>
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-500/20">
                        {pointsHistory.length > 0 ? (
                            pointsHistory.map((entry, i) => (
                                <SILCard key={entry.id || i} entry={entry} index={i} />
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <AlertCircle className="w-12 h-12 text-slate-300 mb-4" />
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500">No Intelligence Records Found</p>
                                <p className="text-[10px] font-bold text-slate-400 mt-2">Attend events to begin accumulation.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Global Guidance Layer */}
            <UserGuide 
                title="Intelligence Protocol"
                context={silContext}
                guidelines={silGuidelines}
                tips={silTips}
            />

            <DetailModal 
                isOpen={modalOpen} 
                onClose={() => setModalOpen(false)} 
                type={modalType} 
                data={modalData} 
            />
        </div>
    );
}
