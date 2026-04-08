import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatsCard({ icon: Icon, label, value, suffix = '', color = '#6366f1', delay = 0, trend = 'up', trendValue = '12%' }) {
    const { dark } = useTheme();
    const [displayValue, setDisplayValue] = useState(0);
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;

    useEffect(() => {
        const duration = 1200;
        const startTime = performance.now();

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * numericValue));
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
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className={`p-8 rounded-[2rem] relative overflow-hidden group transition-all h-full flex flex-col justify-between border ${dark 
                ? 'bg-slate-900/40 border-white/5 shadow-2xl backdrop-blur-xl' 
                : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'
            }`}
        >
            {/* Glow effect */}
            <div 
                className="absolute top-0 right-0 w-32 h-32 blur-[80px] -z-10 group-hover:scale-110 transition-transform duration-700" 
                style={{ background: `${color}15` }}
            />

            <div className="flex items-start justify-between mb-8">
                <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center p-3.5 shadow-lg relative overflow-hidden"
                    style={{ background: `${color}10`, border: `1px solid ${color}15` }}
                >
                    <Icon className="w-full h-full relative z-10" style={{ color }} />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ backgroundColor: color }} />
                </div>

                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                    trend === 'up' 
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' 
                        : trend === 'down'
                            ? 'bg-red-500/10 text-red-500 border border-red-500/10'
                            : 'bg-slate-500/10 text-slate-500 border border-slate-500/10'
                }`}>
                    {trend === 'up' && <TrendingUp className="w-3 h-3" />}
                    {trend === 'down' && <TrendingDown className="w-3 h-3" />}
                    {trend === 'neutral' && <Minus className="w-3 h-3" />}
                    {trendValue}
                </div>
            </div>

            <div>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                    {label}
                </p>
                <div className="flex items-baseline gap-1">
                    <p className={`text-4xl font-black tracking-tighter ${dark ? 'text-white' : 'text-slate-900'}`}>
                        {displayValue.toLocaleString()}
                    </p>
                    {suffix && (
                        <span className="text-sm font-black text-slate-500 uppercase">{suffix}</span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
