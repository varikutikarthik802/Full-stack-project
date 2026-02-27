import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function StatsCard({ icon, label, value, suffix = '', color = '#6366f1', delay = 0 }) {
    const { dark } = useTheme();
    const [displayValue, setDisplayValue] = useState(0);
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;

    useEffect(() => {
        let start = 0;
        const end = numericValue;
        const duration = 1200;
        const startTime = performance.now();

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
        };

        const timer = setTimeout(() => requestAnimationFrame(animate), delay * 1000);
        return () => clearTimeout(timer);
    }, [numericValue, delay]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg shadow-gray-100/50'
                }`}
        >
            <div className="flex items-center gap-4">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${color}20` }}
                >
                    {icon}
                </div>
                <div>
                    <p className={`text-xs font-medium uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                        {label}
                    </p>
                    <p className={`text-2xl font-bold mt-0.5 ${dark ? 'text-white' : 'text-gray-900'}`}>
                        {displayValue.toLocaleString()}{suffix}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
