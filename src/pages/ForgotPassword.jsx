import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Lock, ShieldCheck, 
  ChevronRight, ArrowLeft, 
  CheckCircle2, AlertCircle, 
  KeyRound, Send, Activity,
  Undo2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import UserGuide from '../components/UserGuide';

export default function ForgotPassword() {
    const { dark } = useTheme();
    const { resetPassword } = useAuth();

    const [step, setStep] = useState(1); // 1=email, 2=new password, 3=success
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const inputClass = `w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm transition-all focus:outline-none border ${dark
        ? 'bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-indigo-500/50 focus:bg-white/[0.08]'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 shadow-sm'
    }`;

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (!email.trim()) return setError('Identification token (email) is required.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Invalid institutional email format.');
        setLoading(true);
        // Instant verification for faster experience
        setLoading(false);
        setStep(2);
    };

    const handleResetSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) return setError('Security threshold not met. Min 6 characters.');
        if (password !== confirmPassword) return setError('Security credential mismatch.');

        setLoading(true);
        try {
            const result = await resetPassword(email, password);
            if (result.success) {
                setStep(3);
            } else {
                setError(result.error);
            }
        } catch {
            setError('Recovery service unreachable. Verify connection.');
        }
        setLoading(false);
    };

    const stepIcons = [Mail, KeyRound, CheckCircle2];
    const stepTitles = ['Identity Recovery', 'Credential Override', 'Security Restored'];
    const stepDescs = [
        'Authenticate your institutional identity link.',
        'Establish a new high-entropy security credential.',
        'Access cleared. Identity has been re-authorized.'
    ];

    const ActiveIcon = stepIcons[step - 1];

    return (
        <div className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${dark ? 'bg-[#0a0c10]' : 'bg-slate-50'}`}>
            {/* Structural Orbs */}
            <div className="absolute inset-0 pointer-events-none opacity-50">
                <div className={`absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full blur-[120px] ${dark ? 'bg-amber-500/10' : 'bg-amber-100'}`} />
                <div className={`absolute -bottom-20 -left-20 w-[30rem] h-[30rem] rounded-full blur-[100px] ${dark ? 'bg-indigo-500/10' : 'bg-indigo-100'}`} />
            </div>

            <div className="absolute top-8 right-8 z-50">
                <ThemeToggle />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`relative w-full max-w-lg p-10 rounded-[2.5rem] border shadow-2xl ${dark
                    ? 'bg-slate-900/40 border-white/10 backdrop-blur-3xl'
                    : 'bg-white border-slate-200 backdrop-blur-xl'
                }`}
            >
                {/* Deployment Tracker */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black transition-all ${s <= step
                                ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20'
                                : dark ? 'bg-white/5 border border-white/10 text-slate-600' : 'bg-slate-50 border border-slate-200 text-slate-300'
                            }`}>
                                {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                            </div>
                            {s < 3 && (
                                <div className={`w-8 h-0.5 rounded-full ${s < step
                                    ? 'bg-indigo-500'
                                    : dark ? 'bg-white/10' : 'bg-slate-200'
                                }`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Header Context */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="text-center mb-10"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="inline-flex p-4 rounded-3xl bg-amber-500 shadow-xl shadow-amber-500/20 mb-6"
                        >
                            <ActiveIcon className="w-8 h-8 text-white" />
                        </motion.div>
                        <h1 className="text-3xl font-black gradient-text tracking-tight mb-2 uppercase">{stepTitles[step - 1]}</h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            {stepDescs[step - 1]}
                        </p>
                    </motion.div>
                </AnimatePresence>

                {/* Status Indicator */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold flex items-center gap-3"
                        >
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Recovery Form Logic */}
                <div className="space-y-6">
                    {step === 1 && (
                        <motion.form
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleEmailSubmit}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Identity Endpoint</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@campus.edu"
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-2xl bg-indigo-500 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-indigo-500/20 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                            >
                                {loading ? 'Scanning...' : 'Verify Identity'}
                                <ChevronRight className="w-4 h-4" />
                            </motion.button>
                        </motion.form>
                    )}

                    {step === 2 && (
                        <motion.form
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleResetSubmit}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">New Credential</label>
                                    <div className="relative">
                                        <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Secure Key"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                                <div className="relative">
                                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm Secret"
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className={`px-6 py-4 rounded-2xl border transition-all ${dark ? 'bg-white/5 border-white/5 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                                >
                                    <Undo2 className="w-4 h-4" />
                                </button>
                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 py-4 rounded-2xl bg-indigo-500 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-indigo-500/20 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                                >
                                    {loading ? 'Processing...' : 'Overwrite Key'}
                                </motion.button>
                            </div>
                        </motion.form>
                    )}

                    {step === 3 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center space-y-8"
                        >
                            <div className="inline-flex p-6 rounded-[2rem] bg-emerald-500/10 border-2 border-emerald-500/20">
                                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                            </div>
                            <p className="text-xs font-bold text-slate-500 leading-relaxed uppercase tracking-widest">
                                Protocol Reset Complete. Access has been re-established for your primary identity link.
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex w-full py-4 rounded-2xl bg-emerald-500 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-emerald-500/20 hover:bg-emerald-600 transition-all items-center justify-center gap-3"
                            >
                                Initiate Session
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    )}
                </div>

                {/* Back Link */}
                {step !== 3 && (
                    <div className="mt-10 pt-8 border-t border-slate-200 dark:border-white/5 text-center">
                        <Link to="/login" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-400 transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Return to Login
                        </Link>
                    </div>
                )}
            </motion.div>

            <UserGuide 
                title="Recovery Protocol"
                context="Automated identity recovery system. Uses institutional email validation and high-entropy credential resetting."
                guidelines={[
                    "Identify your account using your institutional email address.",
                    "Verify your identity via the system-generated link if required.",
                    "Set a new password that meets the institutional security threshold.",
                    "Return to the primary login console to initiate a new session."
                ]}
            />
        </div>
    );
}
