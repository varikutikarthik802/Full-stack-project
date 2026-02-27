import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { notifications } from '../data/mockData';

const typeIcons = { event: '📅', sil: '⭐', achievement: '🏆' };
const typeColors = { event: 'border-indigo-500', sil: 'border-amber-500', achievement: 'border-emerald-500' };

export default function NotificationDrawer({ open, onClose }) {
    const { dark } = useTheme();

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 z-[60]"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className={`fixed right-0 top-0 bottom-0 w-full max-w-sm z-[70] overflow-y-auto ${dark ? 'bg-slate-900 border-l border-white/5' : 'bg-white border-l border-gray-200'
                            }`}
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Notifications</h2>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onClose}
                                    className={`p-2 rounded-xl ${dark ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </motion.button>
                            </div>

                            <div className="space-y-3">
                                {notifications.map((notif, i) => (
                                    <motion.div
                                        key={notif.id}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className={`p-4 rounded-2xl border-l-4 ${typeColors[notif.type]} ${dark
                                                ? `bg-white/5 ${!notif.read ? 'ring-1 ring-indigo-500/30' : ''}`
                                                : `bg-gray-50 ${!notif.read ? 'ring-1 ring-indigo-200' : ''}`
                                            }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <span className="text-xl mt-0.5">{typeIcons[notif.type]}</span>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{notif.title}</p>
                                                <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{notif.message}</p>
                                                <p className={`text-xs mt-2 ${dark ? 'text-slate-500' : 'text-gray-400'}`}>{notif.time}</p>
                                            </div>
                                            {!notif.read && (
                                                <span className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
