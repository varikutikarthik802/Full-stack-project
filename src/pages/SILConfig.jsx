import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';
import api from '../api';
import UserGuide from '../components/UserGuide';
import Tooltip from '../components/Tooltip';
import { 
  Settings, Zap, ShieldCheck, 
  Target, TrendingUp, Info,
  AlertCircle, Save, Sliders,
  Lock, Terminal
} from 'lucide-react';

export default function SILConfig() {
    const { dark } = useTheme();
    const { silConfig, setSilConfig, silPoints, tier, TIERS } = useSIL();

    const [saving, setSaving] = useState(false);
    const [saveMsg, setSaveMsg] = useState('');

    // Fetch config from API on mount
    useEffect(() => {
        api.get('/sil/config')
            .then(data => setSilConfig(data))
            .catch(() => { });
    }, []);

    const update = (key, value) => {
        setSilConfig(prev => ({ ...prev, [key]: value }));
        setSaveMsg('');
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.put('/sil/config', silConfig);
            setSaveMsg('Configuration saved!');
            setTimeout(() => setSaveMsg(''), 3000);
        } catch {
            setSaveMsg('Failed to save.');
        }
        setSaving(false);
    };

    const sliderClass = `w-full h-2 rounded-full appearance-none cursor-pointer ${dark ? 'bg-white/10' : 'bg-gray-200'
        } accent-indigo-500`;

    // Simulated preview calculation
    const previewPoints = silConfig.basePoints +
        (silConfig.streakEnabled ? silConfig.streakBonus : 0);
    const previewWithLeadership = silConfig.leadershipEnabled
        ? Math.round(previewPoints * silConfig.leadershipMultiplier)
        : previewPoints;

    // Admin Guidelines & Data
    const configGuidelines = [
        "Base Points represent the foundational value of any validated extracurricular activity.",
        "The Leadership Multiplier is an exponential growth factor for organizational roles.",
        "Streak Bonuses incentivize persistent engagement and are triggered at day 3 of activity.",
        "System wide changes to SIL configuration are logged for audit and institutional compliance."
    ];

    const configTips = [
        "Audit check: Higher multipliers can lead to rapid point inflation in the ecosystem.",
        "Balance: Ensure base points align with academic credit equivalents."
    ];

    const configContext = "Master Intelligence Configuration. Calibrate the scoring algorithms that drive student engagement across the platform.";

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
                        <Terminal className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">System Kernel</span>
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`text-4xl font-black ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}
                >
                    SIL Logic Console
                </motion.h1>
                <p className={`mt-2 text-sm max-w-lg ${dark ? 'text-slate-500' : 'text-slate-500'} italic`}>
                    Administrative control over the social intelligence scoring parameters and algorithmic multipliers.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Settings Pane */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Base points */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className={`p-8 rounded-[2.5rem] border shadow-xl relative overflow-hidden group ${dark ? 'bg-slate-900/40 border-white/5 shadow-2xl' : 'bg-white border-slate-200'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Activity Value</h3>
                                <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Base Points Per Instance</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                                <Target className="w-5 h-5 text-indigo-500" />
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                            <input
                                type="range"
                                min={5}
                                max={50}
                                value={silConfig.basePoints}
                                onChange={e => update('basePoints', Number(e.target.value))}
                                className={sliderClass}
                            />
                            <div className="flex flex-col items-end">
                                <motion.span
                                    key={silPoints}
                                    initial={{ scale: 1.2 }}
                                    animate={{ scale: 1 }}
                                    className={`text-3xl font-black ${dark ? 'text-white' : 'text-indigo-600'}`}
                                >
                                    {silConfig.basePoints}
                                </motion.span>
                                <span className="text-[10px] font-black uppercase text-slate-500">Points</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Leadership multiplier */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className={`p-8 rounded-[2.5rem] border shadow-xl relative overflow-hidden group ${dark ? 'bg-slate-900/40 border-white/5 shadow-2xl' : 'bg-white border-slate-200'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-purple-500" />
                                </div>
                                <div>
                                    <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Leadership Multiplier</h3>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Institutional Accountability Factor</p>
                                </div>
                            </div>
                            <Toggle enabled={silConfig.leadershipEnabled} onChange={v => update('leadershipEnabled', v)} />
                        </div>
                        
                        <AnimatePresence>
                            {silConfig.leadershipEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="flex items-center gap-6 pt-2">
                                        <input
                                            type="range"
                                            min={1}
                                            max={3}
                                            step={0.1}
                                            value={silConfig.leadershipMultiplier}
                                            onChange={e => update('leadershipMultiplier', Number(e.target.value))}
                                            className={sliderClass}
                                        />
                                        <div className="flex flex-col items-end">
                                            <motion.span
                                                key={silConfig.leadershipMultiplier}
                                                initial={{ scale: 1.2 }}
                                                animate={{ scale: 1 }}
                                                className={`text-3xl font-black ${dark ? 'text-white' : 'text-indigo-600'}`}
                                            >
                                                {silConfig.leadershipMultiplier.toFixed(1)}x
                                            </motion.span>
                                            <span className="text-[10px] font-black uppercase text-slate-500">Yield</span>
                                        </div>
                                    </div>
                                    <p className="mt-6 text-xs text-slate-500 italic font-medium">Applied to Club Presidents, Coordinators, and Technical Leads to reward administrative responsibility.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Streak bonus */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`p-8 rounded-[2.5rem] border shadow-xl relative overflow-hidden group ${dark ? 'bg-slate-900/40 border-white/5 shadow-2xl' : 'bg-white border-slate-200'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-emerald-500" />
                                </div>
                                <div>
                                    <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Persistence Bonus</h3>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Streak Incentivization</p>
                                </div>
                            </div>
                            <Toggle enabled={silConfig.streakEnabled} onChange={v => update('streakEnabled', v)} />
                        </div>

                        <AnimatePresence>
                            {silConfig.streakEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="flex items-center gap-6 pt-2">
                                        <input
                                            type="range"
                                            min={1}
                                            max={25}
                                            value={silConfig.streakBonus}
                                            onChange={e => update('streakBonus', Number(e.target.value))}
                                            className={sliderClass}
                                        />
                                        <div className="flex flex-col items-end">
                                            <motion.span
                                                key={silConfig.streakBonus}
                                                initial={{ scale: 1.2 }}
                                                animate={{ scale: 1 }}
                                                className={`text-3xl font-black ${dark ? 'text-white' : 'text-indigo-600'}`}
                                            >
                                                +{silConfig.streakBonus}
                                            </motion.span>
                                            <span className="text-[10px] font-black uppercase text-slate-500">Fixed</span>
                                        </div>
                                    </div>
                                    <p className="mt-6 text-xs text-slate-500 italic font-medium">One-time flat bonus awarded per activity when an active streak of 3+ days is maintained.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* Right Pane: Preview & Global Save */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className={`p-10 rounded-[2.5rem] border shadow-2xl sticky top-32 overflow-hidden ${dark
                            ? 'bg-gradient-to-tr from-slate-900 to-indigo-500/10 border-white/5'
                            : 'bg-gradient-to-tr from-white to-indigo-50 border-indigo-100'
                            }`}
                    >
                        <div className="flex items-center gap-3 mb-10">
                            <Sliders className="w-5 h-5 text-indigo-500" />
                            <h3 className={`text-lg font-bold uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                                Scoring Preview
                            </h3>
                        </div>

                        <div className="space-y-6">
                            <PreviewRow dark={dark} label="Base Unit Value" value={silConfig.basePoints} />
                            {silConfig.streakEnabled && (
                                <PreviewRow dark={dark} label="Active Streak (Flat)" value={`+${silConfig.streakBonus}`} />
                            )}
                            <div className={`h-px ${dark ? 'bg-white/5' : 'bg-slate-200'}`} />
                            <PreviewRow dark={dark} label="Base Generation" value={previewPoints} bold />
                            {silConfig.leadershipEnabled && (
                                <>
                                    <PreviewRow dark={dark} label={`Institutional Multiplier (×${silConfig.leadershipMultiplier})`} value={previewWithLeadership} />
                                </>
                            )}
                            <div className={`h-px ${dark ? 'bg-white/5' : 'bg-slate-200'}`} />
                            
                            <motion.div
                                key={previewWithLeadership}
                                initial={{ scale: 1.05 }}
                                animate={{ scale: 1 }}
                                className="flex justify-between items-center py-4"
                            >
                                <div className="space-y-1">
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-indigo-600'}`}>Max Yield</span>
                                    <div className={`text-sm font-black ${dark ? 'text-white' : 'text-slate-900'}`}>Final Points</div>
                                </div>
                                <span className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                                    {previewWithLeadership}
                                </span>
                            </motion.div>
                        </div>

                        {/* Save Action */}
                        <div className="mt-12 space-y-4">
                            <motion.button
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                disabled={saving}
                                className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] text-white bg-indigo-500 hover:bg-indigo-600 shadow-xl shadow-indigo-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                            >
                                {saving ? (
                                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Commit Configuration
                                    </>
                                )}
                            </motion.button>
                            
                            <p className="text-[10px] text-center font-bold text-slate-500 uppercase tracking-widest">Administrator Auth Required</p>
                            
                            <AnimatePresence>
                                {saveMsg && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className={`p-4 rounded-xl border flex items-center gap-3 ${saveMsg.includes('Failed') ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}
                                    >
                                        <Info className="w-4 h-4" />
                                        <span className="text-[10px] font-black uppercase">{saveMsg}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Contextual Guidance */}
            <UserGuide 
                title="System Configuration Guide"
                context={configContext}
                guidelines={configGuidelines}
                tips={configTips}
            />
        </div>
    );
}

function Toggle({ enabled, onChange }) {
    const { dark } = useTheme();
    return (
        <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(!enabled)}
            className={`relative w-14 h-7 rounded-full p-1 transition-colors border ${enabled ? 'bg-indigo-500 border-indigo-400' : dark ? 'bg-white/5 border-white/10' : 'bg-slate-200 border-slate-300'
                }`}
        >
            <motion.div
                className={`w-5 h-5 rounded-full shadow-lg ${enabled ? 'bg-white' : 'bg-slate-400'}`}
                animate={{ x: enabled ? 28 : 0 }}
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
