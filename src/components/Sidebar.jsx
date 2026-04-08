import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Activity, Target, 
  Settings, Calendar, Zap, 
  ChevronRight, LogOut, Shield,
  User as UserIcon, Building2
} from 'lucide-react';

const studentLinks = [
    { path: '/student', label: 'Overview', icon: LayoutDashboard },
    { path: '/student/activities', label: 'Activity Hub', icon: Target },
    { path: '/student/sil', label: 'Intelligence', icon: Zap },
];

const adminLinks = [
    { path: '/admin', label: 'Institutional Overview', icon: Shield },
    { path: '/admin/events', label: 'Logistics Orchestrator', icon: Calendar },
    { path: '/admin/sil-config', label: 'Logic Kernel', icon: Settings },
];

export default function Sidebar() {
    const { dark } = useTheme();
    const { user, logout } = useAuth();
    const links = user?.role === 'admin' ? adminLinks : studentLinks;

    return (
        <aside className={`fixed left-0 top-0 bottom-0 w-72 h-full z-50 hidden lg:flex flex-col p-6 transition-all border-r ${
            dark ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'
        }`}>
            {/* Brand/Signature */}
            <div className="flex items-center gap-3 px-4 mb-12">
                <div className="w-10 h-10 rounded-xl bg-indigo-500 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                    <span className={`text-sm font-black uppercase tracking-widest ${dark ? 'text-white' : 'text-slate-900'}`}>CAMPUSSPHERE</span>
                    <span className="text-[8px] font-black uppercase tracking-[0.3em] text-indigo-500">Intelli-Layer 2.4</span>
                </div>
            </div>

            {/* Navigation Registry */}
            <nav className="flex-1 space-y-2">
                <p className={`px-4 text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Navigation Registry</p>
                {links.map((link, i) => (
                    <motion.div
                        key={link.path}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <NavLink
                            to={link.path}
                            end={link.path === '/student' || link.path === '/admin'}
                            className={({ isActive }) =>
                                `group flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isActive
                                    ? dark
                                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                        : 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-lg shadow-indigo-500/5'
                                    : dark
                                        ? 'text-slate-500 hover:text-white hover:bg-white/5 border border-transparent'
                                        : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <link.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-indigo-500' : ''}`} />
                                    <span className="flex-1">{link.label}</span>
                                    {isActive && <motion.div layoutId="sidebar-active" className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />}
                                </>
                            )}
                        </NavLink>
                    </motion.div>
                ))}
            </nav>

            {/* Identity Anchor */}
            {user && (
                <div className={`mt-auto p-4 rounded-3xl border transition-all ${
                    dark ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50'
                }`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-black">
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className={`text-xs font-black uppercase tracking-tight truncate ${dark ? 'text-white' : 'text-slate-900'}`}>{user.name}</p>
                            <p className={`text-[9px] font-bold uppercase truncate ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{user.department || user.role}</p>
                        </div>
                        <button 
                            onClick={logout}
                            className={`p-2 rounded-lg transition-colors ${dark ? 'hover:bg-red-500/20 text-slate-500 hover:text-red-400' : 'hover:bg-red-50 text-slate-400 hover:text-red-500'}`}
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </aside>
    );
}
