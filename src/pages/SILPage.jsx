import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';
import SILCard from '../components/SILCard';
import Leaderboard from '../components/Leaderboard';

export default function SILPage() {
    const { dark } = useTheme();
    const { silPoints, tier, level, xpProgress, pointsHistory, leaderboard, TIERS, streak } = useSIL();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className={`text-3xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>SIL Intelligence</h1>
                <p className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Your Student Intelligence Level — track points, tiers, and rankings
                </p>
            </motion.div>

            {/* Points overview + Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Main stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`lg:col-span-2 p-8 rounded-3xl ${dark
                            ? 'bg-gradient-to-br from-indigo-500/15 via-slate-800 to-purple-500/15 border border-white/10'
                            : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50 border border-indigo-100 shadow-lg'
                        }`}
                >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <p className={`text-sm font-medium ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}>Total SIL Points</p>
                            <motion.h2
                                key={silPoints}
                                initial={{ scale: 1.1, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className={`text-5xl font-black mt-2 ${dark ? 'text-white' : 'text-gray-900'}`}
                            >
                                {silPoints}
                            </motion.h2>
                            <p className={`text-sm mt-2 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                Level {level} • {tier.icon} {tier.name} • 🔥 {streak}-day streak
                            </p>
                        </div>

                        {/* Tier badge */}
                        <div className={`text-center p-6 rounded-2xl ${dark ? 'bg-white/5' : 'bg-white shadow-md'}`}>
                            <span className="text-5xl">{tier.icon}</span>
                            <p className={`mt-2 text-sm font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{tier.name}</p>
                            <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>Current Tier</p>
                        </div>
                    </div>

                    {/* XP bar */}
                    <div className="mt-8">
                        <div className="flex justify-between text-xs mb-1.5">
                            <span className={dark ? 'text-slate-400' : 'text-gray-500'}>Progress to Level {level + 1}</span>
                            <span className={dark ? 'text-slate-300' : 'text-gray-700'}>{xpProgress}%</span>
                        </div>
                        <div className={`h-3 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${xpProgress}%` }}
                                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Tier badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                        }`}
                >
                    <h3 className={`text-sm font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>Tier Badges</h3>
                    <div className="space-y-3">
                        {TIERS.map((t, i) => (
                            <motion.div
                                key={t.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.05 }}
                                className={`flex items-center gap-3 p-3 rounded-xl ${silPoints >= t.min
                                        ? dark ? 'bg-indigo-500/10 border border-indigo-500/20' : 'bg-indigo-50 border border-indigo-100'
                                        : dark ? 'bg-white/3 opacity-50' : 'bg-gray-50 opacity-50'
                                    }`}
                            >
                                <span className="text-2xl">{t.icon}</span>
                                <div className="flex-1">
                                    <p className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{t.name}</p>
                                    <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{t.min}+ points</p>
                                </div>
                                {silPoints >= t.min && (
                                    <span className="text-xs font-semibold text-emerald-400">✓</span>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Leaderboard + History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Leaderboard */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                        }`}
                >
                    <h3 className={`text-sm font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>🏆 Campus Leaderboard</h3>
                    <Leaderboard data={leaderboard} highlight={1} />
                </motion.div>

                {/* History */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                        }`}
                >
                    <h3 className={`text-sm font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>📋 Points Timeline</h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        {pointsHistory.map((entry, i) => (
                            <SILCard key={entry.id} entry={entry} index={i} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
