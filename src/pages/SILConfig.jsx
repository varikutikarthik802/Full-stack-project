import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';

export default function SILConfig() {
    const { dark } = useTheme();
    const { silConfig, setSilConfig, silPoints, tier, TIERS } = useSIL();

    const update = (key, value) => {
        setSilConfig(prev => ({ ...prev, [key]: value }));
    };

    const sliderClass = `w-full h-2 rounded-full appearance-none cursor-pointer ${dark ? 'bg-white/10' : 'bg-gray-200'
        } accent-indigo-500`;

    // Simulated preview calculation
    const previewPoints = silConfig.basePoints +
        (silConfig.streakEnabled ? silConfig.streakBonus : 0);
    const previewWithLeadership = silConfig.leadershipEnabled
        ? Math.round(previewPoints * silConfig.leadershipMultiplier)
        : previewPoints;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className={`text-3xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>SIL Configuration</h1>
                <p className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Configure the SIL points system and scoring parameters
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Settings */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Base points */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                            }`}
                    >
                        <h3 className={`text-sm font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>Base Points Per Activity</h3>
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min={5}
                                max={50}
                                value={silConfig.basePoints}
                                onChange={e => update('basePoints', Number(e.target.value))}
                                className={sliderClass}
                            />
                            <motion.span
                                key={silConfig.basePoints}
                                initial={{ scale: 1.2 }}
                                animate={{ scale: 1 }}
                                className={`text-lg font-black w-12 text-right ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}
                            >
                                {silConfig.basePoints}
                            </motion.span>
                        </div>
                    </motion.div>

                    {/* Leadership multiplier */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>Leadership Multiplier</h3>
                                <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                    Bonus multiplier for club leaders and coordinators
                                </p>
                            </div>
                            <Toggle enabled={silConfig.leadershipEnabled} onChange={v => update('leadershipEnabled', v)} />
                        </div>
                        {silConfig.leadershipEnabled && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min={1}
                                        max={3}
                                        step={0.1}
                                        value={silConfig.leadershipMultiplier}
                                        onChange={e => update('leadershipMultiplier', Number(e.target.value))}
                                        className={sliderClass}
                                    />
                                    <motion.span
                                        key={silConfig.leadershipMultiplier}
                                        initial={{ scale: 1.2 }}
                                        animate={{ scale: 1 }}
                                        className={`text-lg font-black w-12 text-right ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}
                                    >
                                        {silConfig.leadershipMultiplier}x
                                    </motion.span>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Streak bonus */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>Streak Bonus</h3>
                                <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                    Extra points for maintaining consecutive activity days
                                </p>
                            </div>
                            <Toggle enabled={silConfig.streakEnabled} onChange={v => update('streakEnabled', v)} />
                        </div>
                        {silConfig.streakEnabled && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                            >
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min={1}
                                        max={25}
                                        value={silConfig.streakBonus}
                                        onChange={e => update('streakBonus', Number(e.target.value))}
                                        className={sliderClass}
                                    />
                                    <motion.span
                                        key={silConfig.streakBonus}
                                        initial={{ scale: 1.2 }}
                                        animate={{ scale: 1 }}
                                        className={`text-lg font-black w-12 text-right ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}
                                    >
                                        +{silConfig.streakBonus}
                                    </motion.span>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                </div>

                {/* Live preview */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className={`p-6 rounded-2xl h-fit sticky top-24 ${dark
                            ? 'bg-gradient-to-b from-indigo-500/15 to-slate-800 border border-white/10'
                            : 'bg-gradient-to-b from-indigo-50 to-white border border-indigo-100 shadow-lg'
                        }`}
                >
                    <h3 className={`text-sm font-semibold mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
                        ⚡ Live Scoring Preview
                    </h3>

                    <div className="space-y-4">
                        <PreviewRow dark={dark} label="Base points" value={silConfig.basePoints} />
                        {silConfig.streakEnabled && (
                            <PreviewRow dark={dark} label="Streak bonus" value={`+${silConfig.streakBonus}`} />
                        )}
                        <div className={`h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                        <PreviewRow dark={dark} label="Subtotal" value={previewPoints} bold />
                        {silConfig.leadershipEnabled && (
                            <>
                                <PreviewRow dark={dark} label={`Leadership (×${silConfig.leadershipMultiplier})`} value={previewWithLeadership} />
                            </>
                        )}
                        <div className={`h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                        <motion.div
                            key={previewWithLeadership}
                            initial={{ scale: 1.05.toFixed(2) }}
                            animate={{ scale: 1 }}
                            className="flex justify-between items-center"
                        >
                            <span className={`text-sm font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Final Points</span>
                            <span className="text-2xl font-black gradient-text">{previewWithLeadership}</span>
                        </motion.div>
                    </div>

                    {/* Current system stats */}
                    <div className={`mt-6 pt-6 border-t ${dark ? 'border-white/10' : 'border-gray-200'}`}>
                        <p className={`text-xs font-medium mb-3 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>Current System</p>
                        <div className="flex items-center gap-2">
                            <span className="text-xl">{tier.icon}</span>
                            <div>
                                <p className={`text-sm font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{silPoints} pts</p>
                                <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{tier.name} Tier</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

function Toggle({ enabled, onChange }) {
    const { dark } = useTheme();
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(!enabled)}
            className={`relative w-12 h-6 rounded-full p-0.5 transition-colors ${enabled ? 'bg-indigo-500' : dark ? 'bg-white/10' : 'bg-gray-300'
                }`}
        >
            <motion.div
                className="w-5 h-5 rounded-full bg-white shadow"
                animate={{ x: enabled ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
        </motion.button>
    );
}

function PreviewRow({ dark, label, value, bold }) {
    return (
        <div className="flex justify-between items-center">
            <span className={`text-xs ${bold ? 'font-semibold' : ''} ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{label}</span>
            <span className={`text-sm ${bold ? 'font-bold' : 'font-medium'} ${dark ? 'text-white' : 'text-gray-900'}`}>{value}</span>
        </div>
    );
}
