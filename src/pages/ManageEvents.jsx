import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { events as initialEvents } from '../data/mockData';

export default function ManageEvents() {
    const { dark } = useTheme();
    const [eventsList, setEventsList] = useState(initialEvents);
    const [showModal, setShowModal] = useState(false);
    const [editEvent, setEditEvent] = useState(null);
    const [form, setForm] = useState({ title: '', club: '', date: '', time: '', venue: '', maxParticipants: 50, type: 'Workshop', silPoints: 10, description: '' });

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

    const handleSave = () => {
        if (editEvent) {
            setEventsList(prev => prev.map(e => e.id === editEvent.id ? { ...e, ...form } : e));
        } else {
            setEventsList(prev => [{ id: Date.now(), ...form, participants: 0, status: 'upcoming' }, ...prev]);
        }
        setShowModal(false);
    };

    const toggleStatus = (id) => {
        setEventsList(prev => prev.map(e => e.id === id ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' } : e));
    };

    const inputClass = `w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-colors ${dark
            ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-indigo-500'
            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500'
        }`;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
            >
                <div>
                    <h1 className={`text-3xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>Manage Events</h1>
                    <p className={`mt-1 text-sm ${dark ? 'text-slate-400' : 'text-gray-500'}`}>Create, edit, and manage campus events</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openCreate}
                    className="px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:bg-indigo-600 transition-colors"
                >
                    + Create Event
                </motion.button>
            </motion.div>

            {/* Events table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`rounded-2xl overflow-hidden ${dark ? 'bg-slate-800/80 border border-white/5' : 'bg-white border border-gray-100 shadow-lg'
                    }`}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className={dark ? 'bg-white/5' : 'bg-gray-50'}>
                                <th className={`text-left px-6 py-4 font-semibold ${dark ? 'text-slate-300' : 'text-gray-700'}`}>Event</th>
                                <th className={`text-left px-6 py-4 font-semibold hidden sm:table-cell ${dark ? 'text-slate-300' : 'text-gray-700'}`}>Date</th>
                                <th className={`text-left px-6 py-4 font-semibold hidden md:table-cell ${dark ? 'text-slate-300' : 'text-gray-700'}`}>Participants</th>
                                <th className={`text-left px-6 py-4 font-semibold ${dark ? 'text-slate-300' : 'text-gray-700'}`}>Status</th>
                                <th className={`text-right px-6 py-4 font-semibold ${dark ? 'text-slate-300' : 'text-gray-700'}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {eventsList.map((event, i) => (
                                <motion.tr
                                    key={event.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.03 }}
                                    className={`border-t ${dark ? 'border-white/5 hover:bg-white/3' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
                                >
                                    <td className="px-6 py-4">
                                        <p className={`font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{event.title}</p>
                                        <p className={`text-xs ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{event.club}</p>
                                    </td>
                                    <td className={`px-6 py-4 hidden sm:table-cell ${dark ? 'text-slate-400' : 'text-gray-500'}`}>{event.date}</td>
                                    <td className={`px-6 py-4 hidden md:table-cell ${dark ? 'text-slate-400' : 'text-gray-500'}`}>
                                        {event.participants}/{event.maxParticipants}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleStatus(event.id)}
                                            className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${event.status === 'active'
                                                    ? dark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                                                    : event.status === 'upcoming'
                                                        ? dark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-50 text-amber-600'
                                                        : dark ? 'bg-red-500/20 text-red-400' : 'bg-red-50 text-red-600'
                                                }`}
                                        >
                                            {event.status}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <motion.button
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => openEdit(event)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${dark ? 'bg-white/5 text-slate-300 hover:bg-white/10' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                }`}
                                        >
                                            Edit
                                        </motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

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
                            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[85vh] overflow-y-auto z-50 p-8 rounded-3xl ${dark ? 'bg-slate-900 border border-white/10' : 'bg-white border border-gray-200 shadow-2xl'
                                }`}
                        >
                            <h2 className={`text-xl font-bold mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
                                {editEvent ? 'Edit Event' : 'Create Event'}
                            </h2>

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

                            <div className="flex gap-3 mt-6">
                                <motion.button
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleSave}
                                    className="flex-1 py-2.5 rounded-xl bg-indigo-500 text-white font-semibold text-sm hover:bg-indigo-600 transition-colors"
                                >
                                    {editEvent ? 'Save Changes' : 'Create Event'}
                                </motion.button>
                                <motion.button
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setShowModal(false)}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-medium ${dark ? 'bg-white/5 text-slate-300 hover:bg-white/10' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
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
