import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { clubs } from '../data/mockData';
import ActivityCard from '../components/ActivityCard';

const categories = ['All', 'Technical', 'Cultural', 'Creative', 'Sports'];

export default function Activities() {
    const { dark } = useTheme();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = clubs.filter(club => {
        const matchSearch = club.name.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === 'All' || club.category === category;
        return matchSearch && matchCategory;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className={`text-3xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>Activities & Clubs</h1>
                <p className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Explore clubs, register for activities, and earn SIL points
                </p>
            </motion.div>

            {/* Search & Filter */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
            >
                <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search clubs..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm ${dark
                                ? 'bg-slate-800 border border-white/10 text-white placeholder-slate-500 focus:border-indigo-500'
                                : 'bg-white border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 shadow-sm'
                            } outline-none transition-colors`}
                    />
                </div>

                <div className="flex gap-2 flex-wrap">
                    {categories.map(cat => (
                        <motion.button
                            key={cat}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${category === cat
                                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                                    : dark
                                        ? 'bg-white/5 text-slate-400 hover:bg-white/10'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((club, i) => (
                    <ActivityCard key={club.id} activity={club} index={i} />
                ))}
            </div>

            {filtered.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-center py-20 ${dark ? 'text-slate-500' : 'text-gray-400'}`}
                >
                    <span className="text-4xl">🔍</span>
                    <p className="mt-4 text-lg font-medium">No clubs found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters</p>
                </motion.div>
            )}
        </div>
    );
}
