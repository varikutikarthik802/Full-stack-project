import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function SILCard({ entry, index = 0 }) {
    const { dark } = useTheme();

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, type: 'spring', stiffness: 200, damping: 20 }}
            className={`flex items-center justify-between p-4 rounded-xl ${dark ? 'bg-white/5 hover:bg-white/8' : 'bg-gray-50 hover:bg-gray-100'
                } transition-colors`}
        >
            <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${dark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                    }`}>
                    +{entry.points}
                </div>
                <div>
                    <p className={`text-sm font-medium ${dark ? 'text-white' : 'text-gray-900'}`}>{entry.activity}</p>
                    <p className={`text-xs ${dark ? 'text-slate-500' : 'text-gray-400'}`}>{entry.date}</p>
                </div>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${entry.type === 'earn'
                    ? dark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                    : dark ? 'bg-red-500/20 text-red-400' : 'bg-red-50 text-red-600'
                }`}>
                {entry.type === 'earn' ? '+' : '-'}{entry.points} pts
            </span>
        </motion.div>
    );
}
