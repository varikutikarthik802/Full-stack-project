import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import IntroAnimation from '../components/IntroAnimation';
import Navbar from '../components/Navbar';

const features = [
    { icon: '🎯', title: 'Smart Activity Tracking', desc: 'Automatically track participation across clubs, events, and workshops.' },
    { icon: '⭐', title: 'SIL Points Engine', desc: 'Earn points, climb tiers, and compete on the campus leaderboard.' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Real-time insights into engagement, trends, and department metrics.' },
    { icon: '🔔', title: 'Live Notifications', desc: 'Stay updated with events, achievements, and streak bonuses.' },
    { icon: '🏆', title: 'Gamified Tiers', desc: 'Bronze to Platinum — unlock badges and celebrate milestones.' },
    { icon: '🚀', title: 'Enterprise Scale', desc: 'Built for institutions with thousands of students and hundreds of clubs.' },
];

export default function LandingPage() {
    const { dark } = useTheme();
    const [introSeen, setIntroSeen] = useState(() => localStorage.getItem('introSeen') === 'true');
    const [showContent, setShowContent] = useState(introSeen);

    const handleIntroDone = useCallback(() => {
        localStorage.setItem('introSeen', 'true');
        setIntroSeen(true);
        setShowContent(true);
    }, []);

    return (
        <div className={`min-h-screen ${dark ? 'bg-slate-900' : 'bg-gray-50'}`}>
            {!introSeen && <IntroAnimation onComplete={handleIntroDone} />}

            {showContent && (
                <>
                    <Navbar />
                    <main className="pt-16">
                        {/* Hero */}
                        <section className="relative overflow-hidden">
                            <div className="absolute inset-0 pointer-events-none">
                                <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl ${dark ? 'bg-indigo-500/10' : 'bg-indigo-200/30'
                                    }`} />
                                <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl ${dark ? 'bg-purple-500/10' : 'bg-purple-200/30'
                                    }`} />
                            </div>

                            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                                    className="text-center max-w-4xl mx-auto"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 ${dark ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                                            }`}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        Now Live — Powering 1,200+ Students
                                    </motion.div>

                                    <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight ${dark ? 'text-white' : 'text-gray-900'
                                        }`}>
                                        Your Campus Life,{' '}
                                        <span className="gradient-text">Supercharged</span>
                                    </h1>

                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className={`mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed ${dark ? 'text-slate-400' : 'text-gray-500'
                                            }`}
                                    >
                                        Track extracurricular activities, earn SIL intelligence points, climb leaderboards — all in one beautifully designed platform.
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                                    >
                                        <Link to="/login">
                                            <motion.button
                                                whileHover={{ scale: 1.02, y: -2 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="px-8 py-3.5 rounded-2xl bg-indigo-500 text-white font-semibold text-base shadow-lg shadow-indigo-500/25 hover:bg-indigo-600 transition-colors"
                                            >
                                                Get Started →
                                            </motion.button>
                                        </Link>
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`px-8 py-3.5 rounded-2xl font-semibold text-base ${dark
                                                    ? 'bg-white/10 text-white hover:bg-white/15 border border-white/10'
                                                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm'
                                                } transition-colors`}
                                        >
                                            Watch Demo
                                        </motion.button>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </section>

                        {/* Features */}
                        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-center mb-16"
                            >
                                <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
                                    Everything You Need
                                </h2>
                                <p className={`mt-4 text-lg ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                    Built for modern institutions with a focus on engagement and intelligence.
                                </p>
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {features.map((f, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
                                        whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                        className={`p-8 rounded-2xl ${dark
                                                ? 'bg-slate-800/60 border border-white/5 hover:border-indigo-500/30'
                                                : 'bg-white border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl'
                                            } transition-shadow`}
                                    >
                                        <span className="text-4xl">{f.icon}</span>
                                        <h3 className={`mt-4 text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{f.title}</h3>
                                        <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{f.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* CTA */}
                        <section className={`${dark ? 'bg-slate-800/50' : 'bg-white'}`}>
                            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
                                        Ready to Transform Campus Life?
                                    </h2>
                                    <p className={`mt-4 text-lg ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                        Join thousands of students already tracking their journey.
                                    </p>
                                    <Link to="/login">
                                        <motion.button
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="mt-8 px-10 py-4 rounded-2xl bg-indigo-500 text-white font-semibold text-lg shadow-lg shadow-indigo-500/25 hover:bg-indigo-600 transition-colors"
                                        >
                                            Start Now — It's Free
                                        </motion.button>
                                    </Link>
                                </motion.div>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className={`py-8 px-4 text-center ${dark ? 'text-slate-500' : 'text-gray-400'} text-sm`}>
                            <p>© 2026 CAMPUSSPHERE. Crafted with passion for education.</p>
                        </footer>
                    </main>
                </>
            )}
        </div>
    );
}
