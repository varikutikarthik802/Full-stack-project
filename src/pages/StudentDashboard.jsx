import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSIL } from '../context/SILContext';
import { events } from '../data/mockData';
import StatsCard from '../components/StatsCard';

function CircularProgress({ value, max, size = 100, strokeWidth = 8, color = '#6366f1' }) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / max) * circumference;
    const { dark } = useTheme();

    return (
        <svg width={size} height={size} className="transform -rotate-90">
            <circle
                cx={size / 2} cy={size / 2} r={radius}
                fill="none"
                stroke={dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}
                strokeWidth={strokeWidth}
            />
            <motion.circle
                cx={size / 2} cy={size / 2} r={radius}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            />
        </svg>
    );
}

export default function StudentDashboard() {
    const { dark } = useTheme();
    const { user } = useAuth();
    const { silPoints, streak, tier, level, xpProgress, nextLevelPoints, showLevelUp } = useSIL();

    const upcomingEvents = events.filter(e => e.status === 'upcoming' || e.status === 'active').slice(0, 4);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Level up celebration */}
            <AnimatePresence>
                {showLevelUp && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: -50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -30 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-lg shadow-2xl shadow-indigo-500/30"
                    >
                        🎉 Level Up! You're now Level {level}!
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Welcome card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className={`relative overflow-hidden p-8 rounded-3xl mb-8 ${dark
                        ? 'bg-gradient-to-br from-indigo-500/20 via-slate-800 to-purple-500/20 border border-white/10'
                        : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50 border border-indigo-100 shadow-lg'
                    }`}
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className={`text-sm font-medium ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}
                        >
                            Welcome back 👋
                        </motion.p>
                        <h1 className={`text-3xl sm:text-4xl font-black mt-1 ${dark ? 'text-white' : 'text-gray-900'}`}>
                            {user?.name || 'Student'}
                        </h1>
                        <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                            Level {level} • {tier.icon} {tier.name} Tier • 🔥 {streak}-day streak
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* SIL circular progress */}
                        <div className="relative">
                            <CircularProgress value={xpProgress} max={100} size={100} color="#6366f1" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <motion.span
                                    key={silPoints}
                                    initial={{ scale: 1.3, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className={`text-xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}
                                >
                                    {silPoints}
                                </motion.span>
                                <span className={`text-[10px] ${dark ? 'text-slate-400' : 'text-gray-500'}`}>SIL pts</span>
                            </div>
                        </div>

                        {/* Streak flame */}
                        <div className="text-center">
                            <span className="text-4xl flame-flicker inline-block">🔥</span>
                            <p className={`text-xs font-semibold mt-1 ${dark ? 'text-slate-300' : 'text-gray-700'}`}>{streak} days</p>
                        </div>
                    </div>
                </div>

                {/* XP bar */}
                <div className="mt-6">
                    <div className="flex justify-between text-xs mb-1.5">
                        <span className={dark ? 'text-slate-400' : 'text-gray-500'}>XP Progress</span>
                        <span className={dark ? 'text-slate-300' : 'text-gray-700'}>{xpProgress}/100 to Level {level + 1}</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${xpProgress}%` }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatsCard icon="⭐" label="SIL Points" value={silPoints} color="#6366f1" delay={0.1} />
                <StatsCard icon="🔥" label="Streak" value={streak} suffix=" days" color="#f59e0b" delay={0.15} />
                <StatsCard icon="📊" label="Level" value={level} color="#10b981" delay={0.2} />
                <StatsCard icon={tier.icon} label="Tier" value={silPoints} suffix="" color={tier.color} delay={0.25} />
            </div>

            {/* Upcoming events */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h2 className={`text-xl font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>Upcoming Events</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {upcomingEvents.map((event, i) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 + i * 0.05 }}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                            className={`p-5 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-md'
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{event.title}</h3>
                                    <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{event.club}</p>
                                </div>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${event.status === 'active'
                                        ? dark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                                        : dark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-50 text-amber-600'
                                    }`}>
                                    {event.status}
                                </span>
                            </div>
                            <div className={`flex items-center gap-4 mt-3 text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                <span>📅 {event.date}</span>
                                <span>⏰ {event.time}</span>
                                <span>⭐ +{event.silPoints} SIL</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
