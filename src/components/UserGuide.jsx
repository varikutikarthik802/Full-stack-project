import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  Info, BookOpen, Lightbulb, 
  X, HelpCircle, ChevronRight,
  ShieldCheck, Zap, Activity
} from 'lucide-react';

/**
 * UserGuide Component
 * Provides a highly professional, collapsible sidebar for contextual help and guidelines.
 */
const UserGuide = ({ title, guidelines = [], tips = [], context = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { dark } = useTheme();

  return (
    <div className="fixed right-8 bottom-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-transparent lg:hidden z-[90]"
            />

            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, y: 50, scale: 0.9, x: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`mb-6 w-96 p-8 rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] border overflow-hidden relative z-[100] ${
                dark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              {/* Contextual Glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 blur-[80px] -z-10" />
              
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500 shadow-lg shadow-indigo-500/20">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                  <h3 className={`text-lg font-black uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>{title || 'Protocol Guide'}</h3>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className={`p-2 rounded-xl transition-all ${dark ? 'hover:bg-white/5 text-slate-500 hover:text-white' : 'hover:bg-slate-100 text-slate-400 hover:text-slate-900'}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-10 max-h-[65vh] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-indigo-500/20">
                {context && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <Info className="w-3.5 h-3.5 text-indigo-500" />
                      <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>System Context</h4>
                    </div>
                    <p className={`text-xs leading-relaxed italic ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {context}
                    </p>
                  </section>
                )}

                {guidelines.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                      <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Operational Guidelines</h4>
                    </div>
                    <ul className="space-y-4">
                      {guidelines.map((item, idx) => (
                        <li key={idx} className={`text-xs font-medium flex items-start gap-3 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                          <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                          <span className="flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {tips.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>Analytical Insights</h4>
                    </div>
                    <div className={`p-6 rounded-3xl border ${dark ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-100'}`}>
                      <ul className="space-y-3">
                        {tips.map((tip, idx) => (
                          <li key={idx} className={`text-xs font-black uppercase tracking-tight flex items-start gap-4 ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                            <Zap className="w-4 h-4 flex-shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                )}
              </div>
              
              <div className="mt-10 pt-6 border-t border-white/5 opacity-50 flex items-center justify-between">
                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-500">Intelli-Support v2.0</span>
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.button
        animate={isOpen ? { scale: 0.9, rotate: 90 } : { scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-2xl transition-all relative overflow-hidden group ${
          isOpen 
            ? 'bg-red-500 text-white shadow-red-500/25' 
            : dark ? 'bg-indigo-500 text-white shadow-indigo-500/25' : 'bg-white text-indigo-600 border border-slate-200'
        }`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="help" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
              <HelpCircle className="w-6 h-6" />
              <span className="text-[7px] font-black uppercase tracking-widest mt-1">GUIDE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default UserGuide;
