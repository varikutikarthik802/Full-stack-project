import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32'];

export default function Leaderboard({ data, highlight = 1 }) {
    const { dark } = useTheme();

    return (
        <div className="space-y-2">
            <AnimatePresence>
                {data.map((entry, i) => (
                    <motion.div
                        key={entry.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25, delay: i * 0.03 }}
                        className={`flex items-center gap-4 p-4 rounded-2xl ${entry.id === highlight
                                ? dark
                                    ? 'bg-indigo-500/15 border border-indigo-500/30'
                                    : 'bg-indigo-50 border border-indigo-200'
                                : dark
                                    ? 'bg-white/5'
                                    : 'bg-gray-50'
                            }`}
                    >
                        {/* Rank */}
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
                            style={{
                                color: i < 3 ? rankColors[i] : dark ? '#94a3b8' : '#6b7280',
                                background: i < 3
                                    ? `${rankColors[i]}15`
                                    : dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                            }}
                        >
                            {entry.rank}
                        </div>

                        {/* Avatar */}
                        <span className="text-xl">{entry.avatar}</span>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <p className={`text-sm font-semibold truncate ${dark ? 'text-white' : 'text-gray-900'}`}>
                                {entry.name}
                            </p>
                            <p className={`text-xs ${dark ? 'text-slate-500' : 'text-gray-400'}`}>{entry.department}</p>
                        </div>

                        {/* Points */}
                        <div className="text-right">
                            <p className={`text-sm font-bold ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}>
                                {entry.points}
                            </p>
                            <p className={`text-xs ${dark ? 'text-slate-500' : 'text-gray-400'}`}>pts</p>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
