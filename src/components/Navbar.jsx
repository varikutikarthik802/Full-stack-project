import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import NotificationDrawer from './NotificationDrawer';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { dark } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navLinks = user?.role === 'admin'
        ? [
            { path: '/admin', label: 'Dashboard' },
            { path: '/admin/events', label: 'Events' },
            { path: '/admin/sil-config', label: 'SIL Config' },
        ]
        : user?.role === 'student'
            ? [
                { path: '/student', label: 'Dashboard' },
                { path: '/student/activities', label: 'Activities' },
                { path: '/student/sil', label: 'SIL Points' },
            ]
            : [];

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
                className={`fixed top-0 left-0 right-0 z-50 ${dark ? 'glass border-b border-white/5' : 'glass-light border-b border-gray-200/50'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to={user ? (user.role === 'admin' ? '/admin' : '/student') : '/'} className="flex items-center gap-2">
                            <span className="text-xl font-black tracking-wider gradient-text">CAMPUSSPHERE</span>
                        </Link>

                        {/* Desktop nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors ${location.pathname === link.path
                                            ? dark ? 'text-white' : 'text-indigo-700'
                                            : dark ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                                        }`}
                                >
                                    {location.pathname === link.path && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className={`absolute inset-0 rounded-xl ${dark ? 'bg-white/10' : 'bg-indigo-50'}`}
                                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.label}</span>
                                </Link>
                            ))}
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-3">
                            <ThemeToggle />
                            {user && (
                                <>
                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setNotifOpen(true)}
                                        className={`relative p-2 rounded-xl ${dark ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
                                    </motion.button>

                                    <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/10">
                                        <span className="text-lg">{user.avatar}</span>
                                        <span className={`text-sm font-medium ${dark ? 'text-white' : 'text-gray-900'}`}>{user.name.split(' ')[0]}</span>
                                    </div>

                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        whileHover={{ scale: 1.05 }}
                                        onClick={handleLogout}
                                        className="hidden sm:block px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                                    >
                                        Logout
                                    </motion.button>
                                </>
                            )}

                            {/* Mobile menu */}
                            {user && (
                                <button
                                    className="md:hidden p-2"
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    aria-label="Toggle menu"
                                >
                                    <div className={`w-5 h-0.5 transition-all ${dark ? 'bg-white' : 'bg-gray-900'} ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                                    <div className={`w-5 h-0.5 mt-1 transition-all ${dark ? 'bg-white' : 'bg-gray-900'} ${menuOpen ? 'opacity-0' : ''}`} />
                                    <div className={`w-5 h-0.5 mt-1 transition-all ${dark ? 'bg-white' : 'bg-gray-900'} ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile menu panel */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`md:hidden overflow-hidden border-t ${dark ? 'border-white/5 bg-slate-900/95' : 'border-gray-100 bg-white/95'}`}
                        >
                            <div className="px-4 py-3 space-y-1">
                                {navLinks.map(link => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setMenuOpen(false)}
                                        className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${location.pathname === link.path
                                                ? dark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                                                : dark ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10"
                                >
                                    Logout
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
        </>
    );
}
