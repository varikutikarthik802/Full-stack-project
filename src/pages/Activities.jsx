import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, SlidersHorizontal, 
  Info, ChevronDown, CheckCircle2,
  Users, Calendar, Trophy, Briefcase,
  Zap, Compass
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ActivityCard from '../components/ActivityCard';
import UserGuide from '../components/UserGuide';
import Tooltip from '../components/Tooltip';
import api from '../api';

const categories = ['All', 'Technical', 'Cultural', 'Creative', 'Sports', 'Volunteer'];

const categoryContexts = {
  'Technical': 'Accrues +25% Innovation bonus. Best for Engineering and R&D credits.',
  'Cultural': 'Enhances Social Adaptability score. Mandatory for Liberal Arts integration.',
  'Creative': 'Boosts Digital Portfolio visibility. High impact for Design credits.',
  'Sports': 'Improves Physical Intelligence quotient. Standard SIL point yield.',
  'Volunteer': 'Double (2x) Social Impact points. Grants "Campus Citizen" status.',
  'All': 'Complete directory of authorized campus extracurricular units.'
};

export default function Activities() {
    const { dark } = useTheme();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [clubs, setClubs] = useState([
        { id: 'fh-1', name: 'Robotics & AI Ensemble', category: 'Technical', icon: '🤖', description: 'Advanced automation and neural network research with cross-departmental focus.', members: 42, seats: 100, color: '#6366f1', venue: 'Innovation Lab - Block B' },
        { id: 'fh-2', name: 'Global Creative Nexus', category: 'Creative', icon: '🎨', description: 'Integrating digital design with sustainable architecture and collaborative media.', members: 28, seats: 50, color: '#ec4899', venue: 'Media Studio - 4th Floor' },
        { id: 'fh-3', name: 'Cultural Harmony Group', category: 'Cultural', icon: '🎭', description: 'Celebrating campus diversity through performing arts and social sociology.', members: 112, seats: 200, color: '#f59e0b', venue: 'Open Theater - Central' },
        { id: 'fh-4', name: 'Green Campus Initiative', category: 'Volunteer', icon: '🌿', description: 'Leading institutional sustainability projects and environmental auditing.', members: 65, seats: 150, color: '#10b981', venue: 'Eco Center - North' },
    ]);
    const [loading, setLoading] = useState(true);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    useEffect(() => {
        const fetchClubs = async () => {
            try {
                setLoading(true);
                const data = await api.get('/clubs');
                if (data && data.length > 0) setClubs(data);
            } catch (err) {
                console.error('Failed to load clubs:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchClubs();
    }, []);

    const filtered = clubs.filter(club => {
        const matchSearch = club.name.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === 'All' || club.category === category;
        return matchSearch && matchCategory;
    });

    const activityGuidelines = [
        "Membership requests are authorized by the respective Club Presidents within 48 hours.",
        "Attend at least 3 meetings per month to maintain 'Active' status and receive SIL points.",
        "Tiered activities (Masterclasses, Hackathons) are listed in individual club bulletins.",
        "You can belong to a maximum of 4 clubs simultaneously per academic semester."
    ];

    const activityTips = [
        "Filter by 'Technical' to maximize your technical competency index.",
        "Join one 'Cultural' and one 'Technical' club for the 'Versatile Scholar' bonus."
    ];

    return (
        <div className={`min-h-screen ${dark ? 'bg-[#0a0c10]' : 'bg-slate-50'} pb-20`}>
            {/* Header Section */}
            <div className={`py-12 px-6 md:px-12 border-b ${dark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200'}`}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 mb-2"
                        >
                            <div className="p-2 rounded-lg bg-indigo-500 shadow-lg shadow-indigo-500/20">
                                <Compass className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">Resource Registry</span>
                        </motion.div>
                        <motion.h1 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={`text-4xl font-black ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}
                        >
                            Clubs & Activities
                        </motion.h1>
                        <p className={`mt-2 text-sm max-w-lg ${dark ? 'text-slate-500' : 'text-slate-500'} italic`}>
                            Discover specialized extracurricular units to cultivate your social intelligence and technical competency.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <div className={`p-4 rounded-2xl border flex items-center gap-4 ${dark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200 shadow-sm'}`}>
                            <div className="text-right">
                                <p className="text-lg font-black text-indigo-500">{clubs.length}</p>
                                <p className="text-[10px] uppercase font-bold text-slate-500">Active Units</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                                <Users className="w-5 h-5 text-indigo-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-6 md:px-12 py-10">
                {/* Search & Intelligence Filtering */}
                <div className="flex flex-col lg:flex-row gap-6 mb-12">
                    <div className="relative flex-1 group">
                        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${dark ? 'text-slate-500' : 'text-slate-400'} group-hover:text-indigo-500`} />
                        <input
                            type="text"
                            placeholder="Identify activities or social units..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className={`w-full pl-12 pr-6 py-4 rounded-2xl text-sm transition-all border outline-none font-medium ${dark
                                ? 'bg-slate-900/60 border-white/10 text-white placeholder-slate-600 focus:border-indigo-500/50 focus:bg-slate-900'
                                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 shadow-sm'
                                }`}
                        />
                    </div>

                    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                        <div className={`p-2 rounded-2xl border flex items-center gap-2 ${dark ? 'bg-white/5 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
                            {categories.map(cat => (
                                <Tooltip key={cat} content={categoryContexts[cat] || "Filter by category"}>
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setCategory(cat)}
                                        className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${category === cat
                                            ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20'
                                            : dark
                                                ? 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                                : 'text-slate-500 hover:text-indigo-600 hover:bg-white'
                                            }`}
                                    >
                                        {cat}
                                    </motion.button>
                                </Tooltip>
                            ))}
                        </div>
                        
                        <button 
                            className={`p-4 rounded-2xl border transition-all ${dark ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:text-indigo-600 shadow-sm'}`}
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Loading State */}
                <AnimatePresence>
                    {loading && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-32 space-y-6"
                        >
                            <motion.div 
                                animate={{ rotate: 360 }} 
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full" 
                            />
                            <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Synchronizing Hub Inventory...</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Results Grid */}
                {!loading && (
                    <motion.div 
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filtered.map((club, i) => (
                            <ActivityCard key={club._id || club.id} activity={club} index={i} />
                        ))}
                    </motion.div>
                )}

                {/* Empty State */}
                {!loading && filtered.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-center py-32 rounded-[3rem] border border-dashed ${dark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-slate-100/50'}`}
                    >
                        <div className="w-20 h-20 bg-slate-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <SlidersHorizontal className="w-8 h-8 text-slate-500" />
                        </div>
                        <h3 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}>No Hub Matches</h3>
                        <p className={`text-sm mt-2 font-medium ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                            Synchronize your filters or try an alternative identification.
                        </p>
                        <button 
                            onClick={() => { setSearch(''); setCategory('All'); }}
                            className="mt-8 px-8 py-3 bg-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20"
                        >
                            Reset Registry
                        </button>
                    </motion.div>
                )}
            </main>

            {/* Contextual Guidance */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 mt-10">
                <div className={`p-8 rounded-[2.5rem] border overflow-hidden relative ${dark ? 'bg-indigo-500/5 border-indigo-500/10' : 'bg-indigo-50 border-indigo-100'}`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10" />
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500 flex items-center justify-center shrink-0">
                            <Trophy className="text-white w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-lg font-bold uppercase tracking-tight">SIL Intelligence Multiplying</h4>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                Joining a club isn't just about membership; it's about <span className="text-indigo-500 font-black">Impact Accumulation</span>. Active participants gain access to specialized workshops, leadership grants, and corporate networking invitations.
                            </p>
                        </div>
                        <button className="px-8 py-4 bg-white dark:bg-slate-900 border border-indigo-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-500 transition-all whitespace-nowrap">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            <UserGuide 
                title="Club Registry Guide"
                context="Direct access to verified campus organizational units. Every activity contributes to your social intelligence profile."
                guidelines={activityGuidelines}
                tips={activityTips}
            />
        </div>
    );
}
