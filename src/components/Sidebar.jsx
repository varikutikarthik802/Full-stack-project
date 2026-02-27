import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const studentLinks = [
    { path: '/student', label: 'Dashboard', icon: '📊' },
    { path: '/student/activities', label: 'Activities', icon: '🎯' },
    { path: '/student/sil', label: 'SIL Points', icon: '⭐' },
];

const adminLinks = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/events', label: 'Manage Events', icon: '📅' },
    { path: '/admin/sil-config', label: 'SIL Config', icon: '⚙️' },
];

export default function Sidebar({ open, onClose }) {
    const { dark } = useTheme();
    const { user } = useAuth();
    const links = user?.role === 'admin' ? adminLinks : studentLinks;

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        onClick={onClose}
                    />
                    <motion.aside
                        initial={{ x: -280 }}
                        animate={{ x: 0 }}
                        exit={{ x: -280 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className={`fixed left-0 top-16 bottom-0 w-64 z-50 p-4 ${dark ? 'bg-slate-900 border-r border-white/5' : 'bg-white border-r border-gray-200'
                            }`}
                    >
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        end={link.path === '/student' || link.path === '/admin'}
                                        onClick={onClose}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                                                ? dark
                                                    ? 'bg-indigo-500/20 text-indigo-300'
                                                    : 'bg-indigo-50 text-indigo-700'
                                                : dark
                                                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                                                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                            }`
                                        }
                                    >
                                        <span className="text-lg">{link.icon}</span>
                                        <span>{link.label}</span>
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>

                        {user && (
                            <div className={`absolute bottom-6 left-4 right-4 p-4 rounded-2xl ${dark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{user.avatar}</span>
                                    <div>
                                        <p className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{user.name}</p>
                                        <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{user.department}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
