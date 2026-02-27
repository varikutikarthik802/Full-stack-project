import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

export default function Login() {
    const { dark } = useTheme();
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim()) return setError('Please enter your email.');
        if (!password) return setError('Please enter your password.');

        setLoading(true);
        setTimeout(() => {
            const result = login(email, password);
            if (result.success) {
                navigate(result.user.role === 'admin' ? '/admin' : '/student');
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 600);
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${dark ? 'bg-slate-900' : 'bg-gray-50'}`}>
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-20 left-20 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-indigo-500/10' : 'bg-indigo-200/30'}`} />
                <div className={`absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-purple-500/10' : 'bg-purple-200/30'}`} />
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl ${dark ? 'bg-cyan-500/5' : 'bg-cyan-200/20'}`} />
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
                {/* Logo */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.1, stiffness: 200 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 shadow-lg shadow-indigo-500/25"
                    >
                        <span className="text-3xl">🎯</span>
                    </motion.div>
                    <h1 className="text-2xl font-black tracking-wider gradient-text mb-1">CAMPUSSPHERE</h1>
                    <p className={`text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                        Welcome back! Sign in to your account
                    </p>
                </div>

                {/* Error message */}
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>
                            Email Address
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">📧</span>
                            <input
                                id="login-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@campus.edu"
                                className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${dark
                                    ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:bg-white/10'
                                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
                                    }`}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>
                            Password
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔒</span>
                            <input
                                id="login-password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className={`w-full pl-10 pr-12 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${dark
                                    ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:bg-white/10'
                                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${dark ? 'text-slate-400 hover:text-slate-300' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    {/* Forgot Password link */}
                    <div className="flex justify-end">
                        <Link
                            to="/forgot-password"
                            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Signing in...
                            </span>
                        ) : 'Sign In'}
                    </motion.button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className={`flex-1 h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                    <span className={`text-xs ${dark ? 'text-slate-500' : 'text-gray-400'}`}>OR</span>
                    <div className={`flex-1 h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                </div>

                {/* Register link */}
                <p className={`text-center text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Don't have an account?{' '}
                    <Link to="/register" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                        Create account
                    </Link>
                </p>

                {/* Demo hint */}
                <div className={`mt-5 p-3 rounded-xl text-center ${dark ? 'bg-indigo-500/5 border border-indigo-500/10' : 'bg-indigo-50 border border-indigo-100'}`}>
                    <p className={`text-xs ${dark ? 'text-indigo-300/70' : 'text-indigo-600/70'}`}>
                        <span className="font-semibold">Demo:</span> Student — arjun@campus.edu / campus123 · Admin — priya@campus.edu / admin123
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
