import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, ChevronRight, FileText, 
  Info, Shield, Award, Calendar,
  ArrowRight, CheckCircle2, ChevronDown, Compass
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSIL } from '../context/SILContext';
import { useAuth } from '../context/AuthContext';

export default function ActivityCard({ activity, index = 0 }) {
    const { dark } = useTheme();
    const { addPoints } = useSIL();
    const { user } = useAuth();
    const [isExpanded, setIsExpanded] = useState(false);
    const [registered, setRegistered] = useState(false);
    const [formStage, setFormStage] = useState(0); // 0: Enroll, 1: Details, 2: Finalize

    const seatsLeft = activity.seats - activity.members;
    const seatPercent = (activity.members / activity.seats) * 100;

    const handleNextStage = () => {
        if (formStage < 2) setFormStage(formStage + 1);
        else {
            setRegistered(true);
            addPoints(10, `Unit Enrollment: ${activity.name}`);
            setFormStage(3);

            // Audit dispatch for enrollment
            fetch('/api/audit-log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    action: 'Hub Enrollment', 
                    name: user?.name || 'Unknown User',
                    email: user?.email || 'N/A',
                    role: user?.role || 'student',
                    department: `Activity: ${activity.name} | Venue: ${activity.venue || 'TBA'}` 
                })
            }).catch(e => console.error('Audit fail:', e));
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`group relative rounded-[2rem] border transition-all overflow-hidden ${
                isExpanded 
                ? 'col-span-full shadow-2xl z-10' 
                : 'shadow-lg shadow-slate-200/50 hover:shadow-xl'
            } ${dark ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}
        >
            {/* Header Content */}
            <div className={`p-8 cursor-pointer ${isExpanded ? 'border-b border-white/5' : ''}`} onClick={() => setIsExpanded(!isExpanded)}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <motion.div 
                            layout
                            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-lg transition-transform group-hover:scale-110 ${dark ? 'bg-white/5' : 'bg-slate-50'}`}
                        >
                            {activity.icon}
                        </motion.div>
                        <div>
                            <motion.h3 layout className="text-xl font-bold uppercase tracking-tight">{activity.name}</motion.h3>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">{activity.category} Unit</span>
                                <span className={`w-1 h-1 rounded-full ${dark ? 'bg-white/20' : 'bg-slate-300'}`} />
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{activity.members} Active Members</span>
                            </div>
                        </div>
                    </div>
                    <motion.div 
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className={`p-2 rounded-xl border ${dark ? 'border-white/10' : 'border-slate-200'}`}
                    >
                        <ChevronDown className="w-5 h-5 text-slate-500" />
                    </motion.div>
                </div>
            </div>

            {/* Expanded Content: Forms & Deep Intel */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Information Section */}
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Mission Statement</h4>
                                    <p className={`text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                        {activity.description}. This unit operates under standard campus intelligence protocols, focusing on {activity.category.toLowerCase()} excellence and cross-departmental collaboration.
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className={`p-5 rounded-2xl border ${dark ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-slate-50 border-slate-100 shadow-sm'}`}>
                                        <Award className="w-5 h-5 text-indigo-500 mb-3" />
                                        <h5 className="text-[10px] font-black uppercase mb-1">Point Yield</h5>
                                        <p className="text-lg font-black">+25 SIL/Week</p>
                                    </div>
                                    <div className={`p-5 rounded-2xl border ${dark ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-slate-50 border-slate-100 shadow-sm'}`}>
                                        <Calendar className="w-5 h-5 text-indigo-500 mb-3" />
                                        <h5 className="text-[10px] font-black uppercase mb-1">Unit Cycle</h5>
                                        <p className="text-lg font-black">Mon & Wed</p>
                                    </div>
                                    {activity.venue && (
                                        <div className={`p-5 rounded-2xl border col-span-2 ${dark ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-slate-50 border-slate-100 shadow-sm'}`}>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                                                    <Compass className="w-4 h-4 text-indigo-500" />
                                                </div>
                                                <div>
                                                    <h5 className="text-[10px] font-black uppercase mb-0.5">Physical Venue</h5>
                                                    <p className="text-xs font-bold text-slate-500">{activity.venue}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Integrity Framework</h4>
                                    <div className="flex items-center gap-4 group/intel cursor-pointer p-4 rounded-xl hover:bg-indigo-500/5 transition-colors border border-transparent hover:border-indigo-500/20">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                                            <Shield className="w-5 h-5 text-indigo-500" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs font-bold uppercase tracking-tight">Access Control</p>
                                            <p className="text-[10px] text-slate-500 italic mt-0.5">Click for sub-information Registry →</p>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover/intel:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>

                            {/* Form Section */}
                            <div className={`p-8 rounded-[2rem] border relative overflow-hidden ${dark ? 'bg-white/[0.02] border-white/10' : 'bg-indigo-50/50 border-indigo-100'}`}>
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <FileText className="w-24 h-24" />
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`w-2 h-2 rounded-full ${formStage >= 1 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-slate-700'}`} />
                                        <div className={`flex-1 h-px ${formStage >= 1 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                                        <div className={`w-2 h-2 rounded-full ${formStage >= 2 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-slate-700'}`} />
                                        <div className={`flex-1 h-px ${formStage >= 2 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                                        <div className={`w-2 h-2 rounded-full ${formStage >= 3 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-slate-700'}`} />
                                    </div>

                                    {formStage === 0 && (
                                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                            <h4 className="text-xl font-bold uppercase tracking-tight">Identity Enrollment</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed italic">Begin the verification process to join this activity hub and synchronize your SIL points.</p>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase text-slate-500 block">Personal Statement</label>
                                                    <textarea placeholder="Briefly define your expertise..." className={`w-full p-4 rounded-xl text-xs border outline-none h-24 ${dark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`} />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {formStage === 1 && (
                                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                            <h4 className="text-xl font-bold uppercase tracking-tight">Unit Verification</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed italic">Confirm your department and existing credits to ensure multi-factor project alignment.</p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className={`p-4 rounded-xl border ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
                                                    <p className="text-[10px] font-black uppercase">Credit Path</p>
                                                    <p className="text-sm font-bold text-indigo-500">Standard</p>
                                                </div>
                                                <div className={`p-4 rounded-xl border ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
                                                    <p className="text-[10px] font-black uppercase">Role</p>
                                                    <p className="text-sm font-bold text-indigo-500">Associate</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {formStage === 2 && (
                                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                            <h4 className="text-xl font-bold uppercase tracking-tight">Final Authorization</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed">By finalizing, you agree to institutional guidelines and data synchronization for weekly SIL auditing.</p>
                                            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-3">
                                                <CheckCircle2 className="w-5 h-5" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">Integrity Cleared</span>
                                            </div>
                                        </motion.div>
                                    )}

                                    {formStage === 3 && (
                                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-10 text-center">
                                            <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/20 mb-6">
                                                <CheckCircle2 className="w-10 h-10 text-white" />
                                            </div>
                                            <h4 className="text-2xl font-black uppercase tracking-tight text-emerald-500">Enrolled!</h4>
                                            <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-widest leading-relaxed">Your identity has been successfully paired<br/>with {activity.name}.</p>
                                        </motion.div>
                                    )}

                                    {formStage < 3 && (
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleNextStage}
                                            className="w-full mt-10 py-5 rounded-2xl bg-indigo-500 text-white font-black uppercase tracking-widest text-[10px] shadow-xl shadow-indigo-500/20 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3"
                                        >
                                            {formStage === 2 ? 'Final Dispatch →' : 'Synchronize Identity'}
                                            <ArrowRight className="w-4 h-4" />
                                        </motion.button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
