import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { analyticsData } from '../data/mockData';
import StatsCard from '../components/StatsCard';
import {
    LineChart, Line, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';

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
    const stats = analyticsData.overviewStats;
    const axisColor = dark ? '#475569' : '#d1d5db';
    const textColor = dark ? '#94a3b8' : '#6b7280';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className={`text-3xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>Admin Dashboard</h1>
                <p className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                    Overview of campus engagement and SIL metrics
                </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatsCard icon="👥" label="Total Students" value={stats.totalStudents} color="#6366f1" delay={0.1} />
                <StatsCard icon="🏛️" label="Active Clubs" value={stats.activeClubs} color="#8b5cf6" delay={0.15} />
                <StatsCard icon="📅" label="Total Events" value={stats.totalEvents} color="#10b981" delay={0.2} />
                <StatsCard icon="⭐" label="Avg SIL Points" value={stats.avgSIL} color="#f59e0b" delay={0.25} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* SIL Growth */}
                <ChartCard title="SIL Points Growth" delay={0.3}>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={analyticsData.silGrowth}>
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
                        <LineChart data={analyticsData.monthlyParticipation}>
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
            <ChartCard title="Department Comparison" delay={0.4}>
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={analyticsData.departmentStats}>
                        <CartesianGrid strokeDasharray="3 3" stroke={axisColor} opacity={0.3} />
                        <XAxis dataKey="dept" tick={{ fill: textColor, fontSize: 12 }} axisLine={{ stroke: axisColor }} />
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
                        <Bar dataKey="participation" fill="#6366f1" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="avgSIL" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>
        </div>
    );
}
