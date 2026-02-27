import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';

export default function ActivityCard({ activity, index = 0 }) {
    const { dark } = useTheme();
    const { addPoints } = useSIL();
    const [registered, setRegistered] = useState(false);
    const [showCheck, setShowCheck] = useState(false);

    const seatsLeft = activity.seats - activity.members;
    const seatPercent = (activity.members / activity.seats) * 100;

    const handleRegister = () => {
        if (registered) return;
        setRegistered(true);
        setShowCheck(true);
        addPoints(10, `Joined ${activity.name}`);
        setTimeout(() => setShowCheck(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -6, rotateX: 2, rotateY: -2, transition: { duration: 0.25 } }}
            className={`group relative p-6 rounded-2xl overflow-hidden ${dark
                    ? 'bg-slate-800/80 border border-white/5 hover:border-indigo-500/30'
                    : 'bg-white border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-gray-200/50'
                } transition-shadow`}
        >
            {/* Accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 opacity-60" style={{ background: activity.color }} />

            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">{activity.icon}</span>
                    <div>
                        <h3 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{activity.name}</h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${dark ? 'bg-white/10 text-slate-300' : 'bg-gray-100 text-gray-600'
                            }`}>
                            {activity.category}
                        </span>
                    </div>
                </div>
            </div>

            <p className={`text-sm mb-4 line-clamp-2 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                {activity.description}
            </p>

            {/* Seat availability */}
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1.5">
                    <span className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                        {seatsLeft} seats left
                    </span>
                    <span className={`text-xs font-semibold ${dark ? 'text-slate-300' : 'text-gray-700'}`}>
                        {activity.members}/{activity.seats}
                    </span>
                </div>
                <div className={`h-1.5 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-gray-100'}`}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${seatPercent}%` }}
                        transition={{ delay: index * 0.05 + 0.3, duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: activity.color }}
                    />
                </div>
            </div>

            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleRegister}
                disabled={registered}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${registered
                        ? 'bg-emerald-500/20 text-emerald-400 cursor-default'
                        : 'bg-indigo-500 text-white hover:bg-indigo-600 active:bg-indigo-700'
                    }`}
            >
                {showCheck ? (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                    >
                        ✓ Registered!
                    </motion.span>
                ) : registered ? (
                    'Registered'
                ) : (
                    'Register'
                )}
            </motion.button>
        </motion.div>
    );
}
