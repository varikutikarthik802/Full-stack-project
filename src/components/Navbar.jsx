import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import NotificationDrawer from './NotificationDrawer';
import { 
  Bell, Search, Globe, 
  ChevronRight, Activity, Menu, 
  X, User as UserIcon, Layout
} from 'lucide-react';

export default function Navbar() {
    const { user } = useAuth();
    const { dark } = useTheme();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isLanding = location.pathname === '/';
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const activeRoute = pathSegments[pathSegments.length - 1] || 'Dashboard';

    return (
        <>
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`fixed top-0 right-0 z-40 transition-all duration-300 ${
                    scrolled 
                        ? dark ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-white/80 backdrop-blur-xl border-b border-slate-200/50 py-3'
                        : 'bg-transparent py-5'
                } ${isLanding ? 'left-0' : 'lg:left-72 left-0'} px-4 sm:px-8`}
            >
                <div className={`${isLanding ? 'max-w-7xl' : 'max-w-full'} mx-auto flex items-center justify-between`}>
                    {/* Left: Brand/Breadcrumbs */}
                    <div className="flex items-center gap-4">
                        {isLanding ? (
                            <Link to="/" className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-indigo-500 shadow-lg shadow-indigo-500/20">
                                    <Activity className="w-5 h-5 text-white" />
                                </div>
                                <span className={`text-sm font-black uppercase tracking-widest ${dark ? 'text-white' : 'text-slate-900'}`}>CAMPUSSPHERE</span>
                            </Link>
                        ) : (
                            <>
                                {/* Mobile Toggle */}
                                <button 
                                    className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10"
                                    onClick={() => setMobileMenuOpen(true)}
                                >
                                    <Menu className={`w-5 h-5 ${dark ? 'text-white' : 'text-slate-900'}`} />
                                </button>

                                <div className="hidden sm:flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-indigo-500" />
                                    <ChevronRight className="w-3 h-3 text-slate-500" />
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-white' : 'text-slate-900'}`}>
                                        {activeRoute.replace('-', ' ')}
                                    </span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {!user && isLanding && (
                            <div className="hidden sm:flex items-center gap-2 mr-4">
                                <Link to="/login" className={`text-xs font-black uppercase px-4 py-2 rounded-xl transition-all ${dark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Login</Link>
                                <Link to="/register" className="text-xs font-black uppercase bg-indigo-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 transition-all">Join Network</Link>
                            </div>
                        )}

                        {!isLanding && (
                             <div className={`hidden md:flex items-center gap-3 px-4 py-2 rounded-xl border transition-all ${
                                dark ? 'bg-white/5 border-white/5 focus-within:border-indigo-500/50' : 'bg-slate-50 border-slate-100 focus-within:border-indigo-500'
                            }`}>
                                <Search className="w-4 h-4 text-slate-500" />
                                <input 
                                    type="text" 
                                    placeholder="Global Search..." 
                                    className="bg-transparent border-none outline-none text-[10px] uppercase font-black tracking-widest w-32 focus:w-48 transition-all placeholder:text-slate-600 truncate"
                                />
                            </div>
                        )}

                        <div className="flex items-center gap-1 sm:gap-2">
                            <ThemeToggle />
                            
                            {user && (
                                <>
                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setNotifOpen(true)}
                                        className={`relative p-2.5 rounded-xl transition-all border ${
                                            dark ? 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10' : 'bg-white border-slate-200 text-slate-500 shadow-sm hover:border-indigo-500 hover:text-indigo-500'
                                        }`}
                                    >
                                        <Bell className="w-4 h-4" />
                                        <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white dark:border-slate-900 shadow-lg shadow-indigo-500/50" />
                                    </motion.button>

                                    {/* Network Status */}
                                    <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/10 ml-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500">Live Node</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile Drawer (Overlay logic) */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <>
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setMobileMenuOpen(false)}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
                            />
                            <motion.div 
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className={`fixed top-0 left-0 bottom-0 w-80 z-[70] lg:hidden p-8 flex flex-col ${dark ? 'bg-slate-900' : 'bg-white'}`}
                            >
                                <div className="flex items-center justify-between mb-12">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center">
                                            <Activity className="w-5 h-5 text-white" />
                                        </div>
                                        <span className={`font-black tracking-widest text-sm ${dark ? 'text-white' : 'text-slate-900'}`}>CAMPUSSPHERE</span>
                                    </div>
                                    <button onClick={() => setMobileMenuOpen(false)} className={`p-2 rounded-xl border ${dark ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Terminal Navigation</p>
                                    {/* On mobile, we can just show links or reuse sidebar logic */}
                                    <div className="space-y-2">
                                        <MobileLink to="/student" icon={Layout} label="Dashboard" onClick={() => setMobileMenuOpen(false)} />
                                        <MobileLink to="/student/activities" icon={Activity} label="Activity Hub" onClick={() => setMobileMenuOpen(false)} />
                                        <MobileLink to="/student/sil" icon={Globe} label="Intelligence" onClick={() => setMobileMenuOpen(false)} />
                                    </div>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </motion.nav>

            <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
        </>
    );
}

function MobileLink({ to, icon: Icon, label, onClick }) {
    const { dark } = useTheme();
    return (
        <Link 
            to={to} 
            onClick={onClick}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                dark ? 'hover:bg-white/5 text-slate-400 hover:text-white' : 'hover:bg-slate-50 text-slate-500 hover:text-indigo-600'
            }`}
        >
            <Icon className="w-4 h-4" />
            {label}
        </Link>
    );
}
