import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import api from '../api';
import UserGuide from '../components/UserGuide';
import { 
  Calendar, Clock, MapPin, 
  Users, Plus, Edit2, 
  Trash2, Filter, Search,
  CheckCircle2, AlertTriangle, 
  Settings2, Activity
} from 'lucide-react';

export default function ManageEvents() {
    const { dark } = useTheme();
    const [eventsList, setEventsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editEvent, setEditEvent] = useState(null);
    const [form, setForm] = useState({ title: '', club: '', date: '', time: '', venue: '', maxParticipants: 50, type: 'Workshop', silPoints: 10, description: '' });

    // Admin Metadata & Guidelines
    const eventGuidelines = [
        "Event Title and Club Name serve as primary identifiers for institutional reporting.",
        "Max Participants threshold triggers automatic waitlist functionality once reached.",
        "SIL Points distribution is subject to the system-wide configuration established by the admin.",
        "Active status makes the event visible to the entire student body via the dashboard feed."
    ];

    const eventTips = [
        "Tip: Use high SIL points (20+) for inter-departmental collaborative workshops.",
        "Optimization: Schedule events at least 48 hours in advance for maximum student visibility."
    ];

    const eventContext = "Campus Event Management. Orchestrate student engagement by deploying and monitoring high-impact extracurricular activities.";

    useEffect(() => {
        api.get('/events')
            .then(data => setEventsList(data))
            .catch(err => console.error('Failed to load events:', err))
            .finally(() => setLoading(false));
    }, []);

    const openCreate = () => {
        setEditEvent(null);
        setForm({ title: '', club: '', date: '', time: '', venue: '', maxParticipants: 50, type: 'Workshop', silPoints: 10, description: '' });
        setShowModal(true);
    };

    const openEdit = (event) => {
        setEditEvent(event);
        setForm({ title: event.title, club: event.club, date: event.date, time: event.time, venue: event.venue, maxParticipants: event.maxParticipants, type: event.type, silPoints: event.silPoints, description: event.description });
        setShowModal(true);
    };

    const handleSave = async () => {
        try {
            if (editEvent) {
                const updated = await api.put(`/events/${editEvent._id}`, form);
                setEventsList(prev => prev.map(e => e._id === editEvent._id ? updated : e));
            } else {
                const created = await api.post('/events', form);
                setEventsList(prev => [created, ...prev]);
            }
            setShowModal(false);
        } catch (err) {
            console.error('Save event error:', err);
            alert(err.error || 'Failed to save event.');
        }
    };

    const toggleStatus = async (id) => {
        try {
            const updated = await api.patch(`/events/${id}/status`);
            setEventsList(prev => prev.map(e => e._id === id ? updated : e));
        } catch (err) {
            console.error('Toggle status error:', err);
        }
    };

    const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${dark
        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-indigo-500'
        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500'
        }`;

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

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
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">Logistics Node</span>
                </motion.div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={`text-4xl font-black ${dark ? 'text-white' : 'text-slate-900'} uppercase tracking-tight`}
                        >
                            Event Orchestrator
                        </motion.h1>
                        <p className={`mt-2 text-sm max-w-lg ${dark ? 'text-slate-500' : 'text-slate-500'} italic`}>
                            Managing infrastructure and engagement parameters for the campus activity network.
                        </p>
                    </div>
                    
                    <motion.button
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={openCreate}
                        className="px-8 py-4 rounded-2xl bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-500/25 hover:bg-indigo-600 transition-all flex items-center gap-3"
                    >
                        <Plus className="w-4 h-4" />
                        Deploy New Event
                    </motion.button>
                </div>
            </header>

            {/* Controls Bar */}
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="flex items-center justify-between gap-4 mb-8"
            >
                <div className="flex items-center gap-4 flex-1 max-w-md">
                    <div className={`flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all ${dark ? 'bg-white/5 border-white/10 focus-within:border-indigo-500/50' : 'bg-white border-slate-200 focus-within:border-indigo-500'}`}>
                        <Search className="w-4 h-4 text-slate-500" />
                        <input 
                            type="text" 
                            placeholder="Search active events..." 
                            className="bg-transparent border-none outline-none text-xs w-full text-slate-400 placeholder:text-slate-600"
                        />
                    </div>
                    <button className={`p-2.5 rounded-xl border ${dark ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-white border-slate-200 text-slate-500'}`}>
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
                <div className={`hidden md:flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                    Total Managed: {eventsList.length}
                </div>
            </motion.div>

            {/* Events Registry Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`rounded-[2.5rem] overflow-hidden border shadow-2xl ${dark ? 'bg-slate-900/40 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-slate-200/50'
                    }`}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className={`${dark ? 'bg-white/5' : 'bg-slate-50'} border-b ${dark ? 'border-white/5' : 'border-slate-100'}`}>
                                <th className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Event Signature</th>
                                <th className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] hidden sm:table-cell ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Schedule</th>
                                <th className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] hidden md:table-cell ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Engagement</th>
                                <th className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>System Status</th>
                                <th className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-right ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {eventsList.map((event, i) => (
                                <motion.tr
                                    key={event._id || event.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    className={`group transition-all ${dark ? 'hover:bg-white/[0.02]' : 'hover:bg-slate-50'}`}
                                >
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${dark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                                                <Calendar className="w-5 h-5 text-indigo-500" />
                                            </div>
                                            <div>
                                                <p className={`font-black text-sm uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900 group-hover:text-indigo-600 transition-colors'}`}>{event.title}</p>
                                                <p className={`text-[10px] font-bold ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{event.club}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 hidden sm:table-cell">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3 h-3 text-slate-500" />
                                                <span className={`text-xs font-bold ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{event.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-3 h-3 text-slate-500" />
                                                <span className={`text-[10px] text-slate-500 font-medium`}>{event.venue}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 hidden md:table-cell">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 max-w-[100px] h-1.5 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                                                    className="h-full bg-indigo-500"
                                                />
                                            </div>
                                            <span className={`text-[10px] font-black ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                                                {event.participants}/{event.maxParticipants}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <button
                                            onClick={() => toggleStatus(event._id)}
                                            className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-lg border transition-all ${event.status === 'active'
                                                ? dark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/5' : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                                                : event.status === 'upcoming'
                                                    ? dark ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-amber-50 border-amber-100 text-amber-600'
                                                    : dark ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-red-50 border-red-100 text-red-600'
                                                }`}
                                        >
                                            {event.status}
                                        </button>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => openEdit(event)}
                                            className={`p-2 rounded-xl border group transition-all ${dark ? 'bg-white/5 border-white/10 hover:border-indigo-500/50' : 'bg-white border-slate-200 hover:border-indigo-200'
                                                }`}
                                        >
                                            <Edit2 className={`w-4 h-4 ${dark ? 'text-slate-400' : 'text-slate-500'} group-hover:text-indigo-500`} />
                                        </motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Contextual User Guidance */}
            <UserGuide 
                title="Orchestration Protocol"
                context={eventContext}
                guidelines={eventGuidelines}
                tips={eventTips}
            />

            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50"
                            onClick={() => setShowModal(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[85vh] overflow-y-auto z-50 p-10 rounded-[2.5rem] border shadow-2xl ${dark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'
                                }`}
                        >
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 rounded-lg bg-indigo-500/10">
                                    <Plus className="w-4 h-4 text-indigo-500" />
                                </div>
                                <h2 className={`text-xl font-black uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                                    {editEvent ? 'Configure Event' : 'Deploy Event'}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <input className={inputClass} placeholder="Event title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                                <input className={inputClass} placeholder="Club name" value={form.club} onChange={e => setForm({ ...form, club: e.target.value })} />
                                <div className="grid grid-cols-2 gap-4">
                                    <input className={inputClass} type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                                    <input className={inputClass} placeholder="Time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
                                </div>
                                <input className={inputClass} placeholder="Venue" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} />
                                <div className="grid grid-cols-2 gap-4">
                                    <input className={inputClass} type="number" placeholder="Max participants" value={form.maxParticipants} onChange={e => setForm({ ...form, maxParticipants: Number(e.target.value) })} />
                                    <input className={inputClass} type="number" placeholder="SIL Points" value={form.silPoints} onChange={e => setForm({ ...form, silPoints: Number(e.target.value) })} />
                                </div>
                                <textarea className={`${inputClass} resize-none h-20`} placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                            </div>

                            <div className="flex gap-4 mt-10">
                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleSave}
                                    className="flex-1 py-4 rounded-xl bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-600 shadow-lg shadow-indigo-500/25 transition-all"
                                >
                                    {editEvent ? 'Update Records' : 'Initialize Feed'}
                                </motion.button>
                                <motion.button
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setShowModal(false)}
                                    className={`px-8 py-4 rounded-xl text-xs font-black uppercase tracking-[0.2em] transition-all border ${dark ? 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'
                                        }`}
                                >
                                    Cancel
                                </motion.button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
