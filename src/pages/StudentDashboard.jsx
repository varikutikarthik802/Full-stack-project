import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Book, Calendar, Target, 
  ChevronRight, ArrowUpRight, TrendingUp,
  Clock, Award, Zap, Bell, CheckCircle2,
  Info, HelpCircle, Settings, ChevronDown,
  LayoutDashboard, Star, Users, Briefcase
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer 
} from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSIL } from '../context/SILContext';
import api from '../api';
import UserGuide from '../components/UserGuide';
import Tooltip from '../components/Tooltip';
import DetailModal from '../components/DetailModal';

const StudentDashboard = () => {
  const { dark } = useTheme();
  const { user } = useAuth();
  const { silPoints, streak, tier, level, xpProgress } = useSIL();
  
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [activityLog, setActivityLog] = useState([]);
  const [period, setPeriod] = useState('Full Semester');
  const [loading, setLoading] = useState(true);
  
  // Modal state for internal details
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [modalData, setModalData] = useState({});

  const openDetails = (type, data) => {
    setModalType(type);
    setModalData(data);
    setModalOpen(true);
  };

  // Professional Internal Data: Guidelines & Tips
  const dashboardGuidelines = [
    "SIL Points (Social Intelligence Learning) represent your growth in extracurricular leadership and social skills.",
    "The 'Flame Streak' is maintained by logging activity every 48 hours. Streaks over 7 days grant a 1.2x point multiplier.",
    "Achievement Tiers (Bronze, Silver, Gold, Platinum) are unlocked based on total cumulative SIL points.",
    "Contextual help and tooltips are available on every metric card for detailed definitions."
  ];

  const dashboardTips = [
    "Attend Technical Workshops to boost your 'Innovation' score.",
    "Join a Cultural Club to double your social networking points this month.",
    "Volunteer as a Lead Organizer for a +50 SIL point bonus."
  ];

  const dashboardContext = "Your Enterprise-Grade Intelligence Dashboard. Track your progress across Social, Technical, and Cultural dimensions with real-time data sync.";

  // Sample historical data for visualization
  const graphData = [
    { name: 'Jan', pts: 45, xp: 120 },
    { name: 'Feb', pts: 82, xp: 250 },
    { name: 'Mar', pts: 61, xp: 400 },
    { name: 'Apr', pts: 110, xp: 580 },
    { name: 'May', pts: 95, xp: 710 },
    { name: 'Jun', pts: 140, xp: 900 },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [eventsRes, historyRes] = await Promise.all([
          api.get('/events'),
          api.get('/sil/history')
        ]);
        setUpcomingEvents(eventsRes.filter(e => e.status === 'upcoming' || e.status === 'active').slice(0, 3));
        setActivityLog(historyRes.slice(0, 5));
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className={`min-h-screen flex items-center justify-center ${dark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className={`min-h-screen pb-20 selection:bg-indigo-500/30 ${dark ? 'bg-[#0a0c10] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header with Navigation Stats */}
      <header className={`sticky top-0 z-20 backdrop-blur-xl border-b py-6 px-6 md:px-12 ${dark ? 'bg-slate-900/50 border-white/5' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500"
            >
              Intelligence Hub
            </motion.h1>
            <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
              Session Active for {user?.name || 'Academic User'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${dark ? 'glass border-white/10 hover:bg-white/5' : 'bg-white border-slate-200 hover:border-indigo-500 shadow-sm'}`}>
              <Users className="w-4 h-4 text-indigo-500" />
              <span>Campus Directory</span>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 rounded-xl bg-indigo-500 text-white shadow-xl shadow-indigo-500/20"
            >
              <Bell className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10">
        
        {/* Metric Cards Row */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="SIL Points" 
            value={silPoints} 
            suffix="pts"
            trend="+18% Activity Engagement"
            icon={<Target className="text-white w-6 h-6" />}
            color="bg-indigo-500"
            tooltip="Social Intelligence Learning points generated from validated campus activities."
            dark={dark}
            onClick={() => openDetails('SIL Points', { value: silPoints })}
          />
          <StatCard 
            title="Current Level" 
            value={level} 
            suffix="/ 10"
            trend={`Top ${Math.max(10, 100 - level * 10)}% in Class`}
            icon={<Award className="text-white w-6 h-6" />}
            color="bg-amber-500"
            tooltip="Your overall hierarchical standing in the intelligence ecosystem."
            dark={dark}
            onClick={() => openDetails('Current Level', { value: level })}
          />
          <StatCard 
            title="SIL Tier" 
            value={tier.name} 
            suffix=""
            trend="Tier: Silver Accredited"
            icon={<Star className="text-white w-6 h-6" />}
            color="bg-purple-500"
            tooltip="Recognition status determined by cumulative point thresholds."
            dark={dark}
            onClick={() => openDetails('SIL Tier', { value: tier.name, icon: tier.icon })}
          />
          <StatCard 
            title="Flame Streak" 
            value={streak} 
            suffix="days"
            trend="Active Status: Persistent"
            icon={<Zap className="text-white w-6 h-6" />}
            color="bg-emerald-500"
            tooltip="Consecutive activity log entries. Multipliers apply at day 7."
            dark={dark}
            onClick={() => openDetails('Flame Streak', { value: streak })}
          />
        </section>

        {/* Analytics & Feed Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="lg:col-span-2 space-y-10">
            {/* Main Graph Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-8 rounded-[2.5rem] border relative overflow-hidden group shadow-2xl ${dark ? 'glass border-white/5 bg-slate-900/40' : 'bg-white border-slate-200'}`}
            >
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-3">
                    <TrendingUp className="w-6 h-6 text-indigo-500" />
                    Growth Analytics
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Monthly Intelligence Accumulation</p>
                </div>
                <div className={`p-1 rounded-xl flex gap-1 ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
                  {['Graph', 'Tabular'].map(t => (
                    <button key={t} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${t === 'Graph' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={graphData}>
                    <defs>
                      <linearGradient id="colorPts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} tickLine={false} 
                      tick={{fill: dark ? '#64748b' : '#94a3b8', fontSize: 11, fontWeight: 700}} 
                      dy={10}
                    />
                    <YAxis hide domain={[0, 'dataMax + 50']} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: dark ? '#111827' : '#ffffff', border: 'none', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}
                      itemStyle={{ color: '#6366f1', fontSize: '12px', fontWeight: 'bold' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="pts" 
                      stroke="#6366f1" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorPts)" 
                      animationDuration={2500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Performance Detail Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className={`p-6 rounded-3xl border ${dark ? 'glass border-white/5' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <Zap className="text-orange-500 w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm uppercase tracking-wider">Next Milestone</h4>
                </div>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed italic">
                  Complete the "Robotics Seminar" to unlock the specialized "Technical Leader" badge and gain priority registration.
                </p>
                <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${xpProgress}%` }} className="h-full bg-orange-500" />
                </div>
              </div>
              
              <div className={`p-6 rounded-3xl border flex items-center justify-between ${dark ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-100'}`}>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-indigo-500">Live Status</h4>
                  <p className="text-xs text-slate-500">Global Ranking Active</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-indigo-600">#42</p>
                  <p className="text-[10px] font-bold text-slate-400">Class Rank</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Sidebar */}
          <aside className="space-y-8">
            <div className={`p-8 rounded-[2.5rem] border shadow-xl ${dark ? 'glass border-white/5 bg-slate-900/40' : 'bg-white border-slate-200 shadow-slate-200/50'}`}>
              <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-indigo-500" />
                Upcoming Matrix
              </h3>
              <div className="space-y-6">
                {upcomingEvents.map((event, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-4 group cursor-pointer relative"
                  >
                    <div className="absolute -left-1 top-0 bottom-0 w-1 bg-indigo-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-full" />
                    <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 border transition-all group-hover:bg-indigo-500 group-hover:text-white ${dark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'}`}>
                      <span className={`text-[10px] font-black uppercase ${dark ? 'text-slate-500' : 'text-slate-400'} group-hover:text-indigo-100`}>{event.date.split('-')[1]}</span>
                      <span className="text-xl font-black tracking-tighter">{event.date.split('-')[2]}</span>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <h4 className="text-sm font-bold truncate group-hover:text-indigo-500 transition-colors uppercase tracking-tight">{event.title}</h4>
                      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">{event.club}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <button className={`w-full mt-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border transition-all flex items-center justify-center gap-3 group ${dark ? 'glass border-white/10 hover:bg-white/5' : 'bg-white border-slate-200 hover:border-indigo-500'}`}>
                Explore Activities
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className={`p-8 rounded-[2.5rem] border flex items-center gap-6 ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <CheckCircle2 className="text-white w-8 h-8" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold uppercase tracking-tight">System Integrity</h4>
                <p className="text-[10px] font-semibold text-slate-500 uppercase italic leading-tight">Identity verified via Multi-Factor Hub</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Global Guidance Layer */}
      <UserGuide 
        title="Intelligence Guide"
        context={dashboardContext}
        guidelines={dashboardGuidelines}
        tips={dashboardTips}
      />

      <DetailModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
        data={modalData} 
      />
    </div>
  );
};

/* Professional Metric Component */
const StatCard = ({ title, value, suffix, trend, icon, color, tooltip, dark, onClick }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    onClick={onClick}
    className={`p-8 rounded-3xl border transition-all relative overflow-hidden group shadow-xl cursor-pointer ${dark ? 'glass border-white/10 bg-slate-900/40 hover:bg-slate-900/60' : 'bg-white border-slate-100 hover:border-indigo-200 shadow-slate-200/40'}`}
  >
    <div className={`absolute top-0 right-0 w-32 h-32 ${color}/5 blur-[60px] -z-10 group-hover:scale-150 transition-transform duration-700`} />
    <div className="flex justify-between items-start mb-6">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-lg group-hover:-rotate-6 transition-transform duration-500`}>
        {icon}
      </div>
      <Tooltip content={tooltip}>
        <div className={`p-1.5 rounded-lg border transition-colors ${dark ? 'bg-white/5 border-white/5 hover:border-indigo-500/50' : 'bg-slate-50 border-slate-100 hover:border-indigo-200'}`}>
          <HelpCircle className="w-4 h-4 text-slate-500" />
        </div>
      </Tooltip>
    </div>
    <div>
      <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1.5 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{title}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-black tabular-nums tracking-tighter">{value}</span>
        <span className="text-xs font-bold text-slate-500 uppercase">{suffix}</span>
      </div>
      <p className="mt-4 text-[10px] font-bold text-slate-500 italic flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all">
        <span className="text-emerald-500">●</span> {trend}
      </p>
    </div>
  </motion.div>
);

export default StudentDashboard;
