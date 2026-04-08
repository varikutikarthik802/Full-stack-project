import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import StatsCard from '../components/StatsCard';
import api from '../api';
import UserGuide from '../components/UserGuide';
import {
    LineChart, Line, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import { 
  Users, Building2, Calendar, 
  Star, Activity, PieChart,
  BarChart3, TrendingUp, Info,
  Search, Filter, Download
} from 'lucide-react';

function ChartCard({ title, children, delay = 0 }) {
    const { dark } = useTheme();
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
            className={`p-6 rounded-2xl ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg shadow-gray-100/50'
                }`}
        >
            <h3 className={`text-sm font-semibold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
            {children}
        </motion.div>
    );
}

export default function AdminDashboard() {
    const { dark } = useTheme();
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const axisColor = dark ? '#475569' : '#d1d5db';
    const textColor = dark ? '#94a3b8' : '#6b7280';

    // Admin Metadata & Guidelines
    const adminGuidelines = [
        "Global Engagement Metrics reflect unique student interactions across all campus events.",
        "SIL Growth projections are calculated using a 30-day moving average of points issuance.",
        "Department Comparison highlights institutional disparities and identifies high-activation zones.",
        "Participation latency is monitored to ensure real-time synchronization between clubs and the admin node."
    ];

    const adminTips = [
        "Insight: CSE and ECE departments are trending with a 15% increase in SIL accumulation.",
        "System Check: Ensure all club coordinators have validated their weekly logistics logs."
    ];

    const adminContext = "Institutional Command Center. Monitor the heartbeat of campus social intelligence and strategically deploy engagement initiatives.";

    useEffect(() => {
        api.get('/analytics')
            .then(data => setAnalytics(data))
            .catch(err => console.error('Failed to load analytics:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading || !analytics) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    const stats = analytics.overviewStats;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <header className="mb-12">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 mb-2"
                >
                    <div className="p-2 rounded-lg bg-indigo-500 shadow-lg shadow-indigo-500/20">
                        <Activity className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">System Command</span>
                </motion.div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={`text-4xl font-black ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}
                        >
                            Institutional Intelligence
                        </motion.h1>
                        <p className={`mt-2 text-sm max-w-lg ${dark ? 'text-slate-500' : 'text-slate-500'} italic`}>
                            Holistic surveillance of student extracurricular activity and social intelligence learning (SIL) velocity.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <motion.button
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className={`px-6 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${dark ? 'bg-white/5 border-white/10 text-slate-300 hover:border-indigo-500/50' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-500'}`}
                        >
                            <Download className="w-4 h-4" />
                            Export PDF
                        </motion.button>
                        <motion.button
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-6 py-3 rounded-xl bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-500/25 hover:bg-indigo-600 transition-all flex items-center gap-2"
                        >
                            <Activity className="w-4 h-4" />
                            Live Feed
                        </motion.button>
                    </div>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatsCard icon={Users} label="Total Students" value={stats.totalStudents} color="#6366f1" delay={0.1} trend="up" trendValue="+8.2%" />
                <StatsCard icon={Building2} label="Active Clubs" value={stats.activeClubs} color="#8b5cf6" delay={0.15} trend="neutral" trendValue="0%" />
                <StatsCard icon={Calendar} label="Total Events" value={stats.totalEvents} color="#10b981" delay={0.2} trend="up" trendValue="+12%" />
                <StatsCard icon={Star} label="Avg SIL Points" value={stats.avgSIL} color="#f59e0b" delay={0.25} trend="up" trendValue="+5.4%" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* SIL Growth */}
                <ChartCard title="SIL Points Growth" delay={0.3}>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={analytics.silGrowth}>
                            <defs>
                                <linearGradient id="silGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={axisColor} opacity={0.3} />
                            <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: axisColor }} />
                            <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: axisColor }} />
                            <Tooltip
                                contentStyle={{
                                    background: dark ? '#1e293b' : '#fff',
                                    border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e7eb',
                                    borderRadius: '12px',
                                    fontSize: '12px',
                                    color: dark ? '#fff' : '#111',
                                }}
                            />
                            <Area type="monotone" dataKey="avgPoints" stroke="#6366f1" fill="url(#silGrad)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Participation */}
                <ChartCard title="Monthly Participation" delay={0.35}>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={analytics.monthlyParticipation}>
                            <CartesianGrid strokeDasharray="3 3" stroke={axisColor} opacity={0.3} />
                            <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: axisColor }} />
                            <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: axisColor }} />
                            <Tooltip
                                contentStyle={{
                                    background: dark ? '#1e293b' : '#fff',
                                    border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e7eb',
                                    borderRadius: '12px',
                                    fontSize: '12px',
                                    color: dark ? '#fff' : '#111',
                                }}
                            />
                            <Line type="monotone" dataKey="students" stroke="#6366f1" strokeWidth={2} dot={{ r: 4, fill: '#6366f1' }} />
                            <Line type="monotone" dataKey="events" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4, fill: '#8b5cf6' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Department comparison */}
            <ChartCard title="Departmental Activation" delay={0.4}>
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={analytics.departmentStats}>
                        <CartesianGrid strokeDasharray="3 3" stroke={axisColor} opacity={0.1} vertical={false} />
                        <XAxis dataKey="dept" tick={{ fill: textColor, fontSize: 10, fontWeight: 700 }} axisLine={{ stroke: axisColor, opacity: 0.2 }} />
                        <YAxis tick={{ fill: textColor, fontSize: 10, fontWeight: 700 }} axisLine={{ stroke: axisColor, opacity: 0.2 }} />
                        <Tooltip
                            contentStyle={{
                                background: dark ? '#0f172a' : '#fff',
                                border: dark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #f1f5f9',
                                borderRadius: '16px',
                                fontSize: '10px',
                                fontWeight: 'bold',
                                color: dark ? '#fff' : '#111',
                                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                padding: '12px'
                            }}
                        />
                        <Bar dataKey="participation" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
                        <Bar dataKey="avgSIL" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* Contextual User Guidance */}
            <UserGuide 
                title="Institutional Dashboard Guide"
                context={adminContext}
                guidelines={adminGuidelines}
                tips={adminTips}
            />
        </div>
    );
}
