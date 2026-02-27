import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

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

    const inputClass = `w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${dark
        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:bg-white/10'
        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
        }`;

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (!email.trim()) return setError('Please enter your email.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email.');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 500);
    };

    const handleResetSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) return setError('Password must be at least 6 characters.');
        if (password !== confirmPassword) return setError('Passwords do not match.');

        setLoading(true);
        setTimeout(() => {
            const result = resetPassword(email, password);
            if (result.success) {
                setStep(3);
            } else {
                setError(result.error);
            }
            setLoading(false);
        }, 600);
    };

    const stepIcons = ['📧', '🔐', '✅'];
    const stepTitles = ['Find your account', 'Set new password', 'Password reset!'];
    const stepDescs = [
        'Enter the email associated with your account',
        'Create a strong new password',
        'Your password has been successfully updated',
    ];

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${dark ? 'bg-slate-900' : 'bg-gray-50'}`}>
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-20 right-20 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-amber-500/10' : 'bg-amber-200/30'}`} />
                <div className={`absolute bottom-20 left-20 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-indigo-500/10' : 'bg-indigo-200/30'}`} />
            </div>

            {/* Theme toggle */}
            <div className="absolute top-6 right-6 z-10">
                <ThemeToggle />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className={`relative w-full max-w-md p-8 sm:p-10 rounded-3xl ${dark
                    ? 'bg-slate-800/80 border border-white/10 shadow-2xl shadow-black/30'
                    : 'bg-white/90 border border-gray-200 shadow-2xl shadow-gray-200/50'
                    } backdrop-blur-xl`}
            >
                {/* Progress indicator */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${s <= step
                                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                                : dark ? 'bg-white/5 border border-white/10 text-slate-500' : 'bg-gray-100 border border-gray-200 text-gray-400'
                                }`}>
                                {s < step ? '✓' : s}
                            </div>
                            {s < 3 && (
                                <div className={`w-8 h-0.5 ${s < step
                                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                                    : dark ? 'bg-white/10' : 'bg-gray-200'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Header */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="text-center mb-7"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.1, stiffness: 200 }}
                            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-4 shadow-lg shadow-amber-500/25"
                        >
                            <span className="text-3xl">{stepIcons[step - 1]}</span>
                        </motion.div>
                        <h1 className="text-xl font-black gradient-text mb-1">{stepTitles[step - 1]}</h1>
                        <p className={`text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                            {stepDescs[step - 1]}
                        </p>
                    </motion.div>
                </AnimatePresence>

                {/* Error */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -10, height: 0 }}
                            className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
                        >
                            {error}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Step 1: Email */}
                {step === 1 && (
                    <motion.form
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleEmailSubmit}
                        className="space-y-5"
                    >
                        <div>
                            <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Email Address</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">📧</span>
                                <input
                                    id="forgot-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@campus.edu"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/25 transition-all disabled:opacity-50"
                        >
                            {loading ? 'Verifying...' : 'Continue'}
                        </motion.button>
                    </motion.form>
                )}

                {/* Step 2: New password */}
                {step === 2 && (
                    <motion.form
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleResetSubmit}
                        className="space-y-5"
                    >
                        <div>
                            <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>New Password</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔐</span>
                                <input
                                    id="forgot-new-password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min. 6 characters"
                                    className={`${inputClass} !pr-12`}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${dark ? 'text-slate-400 hover:text-slate-300' : 'text-gray-400 hover:text-gray-600'}`}>
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Confirm New Password</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔒</span>
                                <input
                                    id="forgot-confirm-password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Re-enter new password"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => { setStep(1); setError(''); }}
                                className={`flex-1 py-3.5 rounded-xl font-bold text-sm transition-all ${dark
                                    ? 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                                    : 'bg-gray-100 border border-gray-200 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                Back
                            </button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={loading}
                                className="flex-[2] py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/25 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Resetting...' : 'Reset Password'}
                            </motion.button>
                        </div>
                    </motion.form>
                )}

                {/* Step 3: Success */}
                {step === 3 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-5"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20"
                        >
                            <span className="text-4xl">🎉</span>
                        </motion.div>
                        <p className={`text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                            You can now sign in with your new password.
                        </p>
                        <Link
                            to="/login"
                            className="inline-block w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25 transition-all text-center"
                        >
                            Back to Sign In
                        </Link>
                    </motion.div>
                )}

                {/* Back to login link */}
                {step !== 3 && (
                    <p className={`text-center text-sm mt-6 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                        Remember your password?{' '}
                        <Link to="/login" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            Sign in
                        </Link>
                    </p>
                )}
            </motion.div>
        </div>
    );
}
