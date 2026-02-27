import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

const DEPARTMENTS = [
    'Computer Science', 'Electrical Engineering', 'Mechanical Engineering',
    'Civil Engineering', 'Business Administration', 'Data Science',
    'Information Technology', 'Electronics', 'Mathematics', 'Physics',
    'Chemistry', 'Administration', 'Other',
];

export default function Register() {
    const { dark } = useTheme();
    const { register } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '', email: '', password: '', confirmPassword: '', role: 'student', department: DEPARTMENTS[0],
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const validate = () => {
        if (!form.name.trim()) return 'Please enter your full name.';
        if (!form.email.trim()) return 'Please enter your email.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email address.';
        if (form.password.length < 6) return 'Password must be at least 6 characters.';
        if (form.password !== form.confirmPassword) return 'Passwords do not match.';
        return null;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        const err = validate();
        if (err) return setError(err);

        setLoading(true);
        setTimeout(() => {
            const result = register(form.name, form.email, form.password, form.role, form.department);
            if (result.success) {
                navigate('/login', { state: { registered: true } });
            } else {
                setError(result.error);
                setLoading(false);
            }
        }, 600);
    };

    const inputClass = `w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${dark
        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:bg-white/10'
        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white'
        }`;

    const selectClass = `w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none ${dark
        ? 'bg-white/5 border border-white/10 text-white focus:bg-white/10'
        : 'bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white'
        }`;

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${dark ? 'bg-slate-900' : 'bg-gray-50'}`}>
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-10 right-32 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-emerald-500/10' : 'bg-emerald-200/30'}`} />
                <div className={`absolute bottom-10 left-32 w-80 h-80 rounded-full blur-3xl ${dark ? 'bg-indigo-500/10' : 'bg-indigo-200/30'}`} />
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl ${dark ? 'bg-purple-500/5' : 'bg-purple-200/20'}`} />
            </div>

            {/* Theme toggle */}
            <div className="absolute top-6 right-6 z-10">
                <ThemeToggle />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className={`relative w-full max-w-md p-8 sm:p-10 rounded-3xl my-8 ${dark
                    ? 'bg-slate-800/80 border border-white/10 shadow-2xl shadow-black/30'
                    : 'bg-white/90 border border-gray-200 shadow-2xl shadow-gray-200/50'
                    } backdrop-blur-xl`}
            >
                {/* Header */}
                <div className="text-center mb-7">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.1, stiffness: 200 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-4 shadow-lg shadow-emerald-500/25"
                    >
                        <span className="text-3xl">🚀</span>
                    </motion.div>
                    <h1 className="text-2xl font-black tracking-wider gradient-text mb-1">Create Account</h1>
                    <p className={`text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                        Join CAMPUSSPHERE today
                    </p>
                </div>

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

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Full Name</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">👤</span>
                            <input id="register-name" type="text" value={form.name} onChange={set('name')} placeholder="Enter your full name" className={inputClass} />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Email Address</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">📧</span>
                            <input id="register-email" type="email" value={form.email} onChange={set('email')} placeholder="you@campus.edu" className={inputClass} />
                        </div>
                    </div>

                    {/* Role selector */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Role</label>
                        <div className="grid grid-cols-2 gap-3">
                            {['student', 'admin'].map((role) => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => setForm({ ...form, role })}
                                    className={`p-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${form.role === role
                                        ? role === 'student'
                                            ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                                            : 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                                        : dark
                                            ? 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                                            : 'bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    <span>{role === 'student' ? '🎓' : '👩‍💼'}</span>
                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Department */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Department</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🏛️</span>
                            <select id="register-department" value={form.department} onChange={set('department')} className={selectClass}>
                                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Password</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔒</span>
                            <input
                                id="register-password"
                                type={showPassword ? 'text' : 'password'}
                                value={form.password}
                                onChange={set('password')}
                                placeholder="Min. 6 characters"
                                className={`${inputClass} !pr-12`}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${dark ? 'text-slate-400 hover:text-slate-300' : 'text-gray-400 hover:text-gray-600'}`}>
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className={`block text-xs font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-gray-600'}`}>Confirm Password</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔒</span>
                            <input
                                id="register-confirm-password"
                                type={showPassword ? 'text' : 'password'}
                                value={form.confirmPassword}
                                onChange={set('confirmPassword')}
                                placeholder="Re-enter your password"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Creating account...
                            </span>
                        ) : 'Create Account'}
                    </motion.button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-5">
                    <div className={`flex-1 h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                    <span className={`text-xs ${dark ? 'text-slate-500' : 'text-gray-400'}`}>OR</span>
                    <div className={`flex-1 h-px ${dark ? 'bg-white/10' : 'bg-gray-200'}`} />
                </div>

                {/* Login link */}
                <p className={`text-center text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                        Sign in
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}
