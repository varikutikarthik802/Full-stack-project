import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedTitle from './AnimatedTitle';

function Particle({ index }) {
    const style = useMemo(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * 3 + 1}px`,
        height: `${Math.random() * 3 + 1}px`,
    }), []);

    return (
        <motion.div
            className="absolute rounded-full bg-indigo-500/40"
            style={style}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1.5, 0],
                y: [0, -40 - Math.random() * 60],
            }}
            transition={{
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 2,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
}

export default function IntroAnimation({ onComplete }) {
    const [scene, setScene] = useState(1);
    const [visible, setVisible] = useState(true);
    const particles = useMemo(() => Array.from({ length: 30 }, (_, i) => i), []);

    useEffect(() => {
        const timers = [
            setTimeout(() => setScene(2), 1500),
            setTimeout(() => setScene(3), 3000),
            setTimeout(() => setScene(4), 4000),
            setTimeout(() => {
                setVisible(false);
                setTimeout(onComplete, 600);
            }, 5200),
        ];
        return () => timers.forEach(clearTimeout);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
                    style={{ background: '#000' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                >
                    {/* Particles */}
                    <div className="absolute inset-0 overflow-hidden">
                        {particles.map(i => (
                            <Particle key={i} index={i} />
                        ))}
                    </div>

                    {/* Radial glow */}
                    <motion.div
                        className="absolute rounded-full"
                        style={{
                            width: '600px',
                            height: '600px',
                            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                        }}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: [0.5, 1.2, 1], opacity: [0, 0.8, 0.5] }}
                        transition={{ duration: 3, ease: 'easeOut' }}
                    />

                    {/* Content */}
                    <motion.div
                        className="relative z-10 text-center"
                        animate={scene >= 4 ? { scale: 1.05 } : { scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                    >
                        {/* Title - Scene 2+ */}
                        {scene >= 2 && (
                            <div className="relative">
                                <AnimatedTitle
                                    text="CAMPUSSPHERE"
                                    className="text-6xl sm:text-7xl md:text-8xl font-black tracking-[0.2em] gradient-text neon-text"
                                    delay={0}
                                />
                                {scene >= 4 && (
                                    <motion.div
                                        className="absolute inset-0 light-sweep pointer-events-none"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    />
                                )}
                            </div>
                        )}

                        {/* Subtitle - Scene 3+ */}
                        {scene >= 3 && (
                            <motion.p
                                className="mt-6 text-sm sm:text-base md:text-lg text-white/60 font-light tracking-[0.3em] uppercase"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                            >
                                Student Extracurricular & SIL Intelligence Platform
                            </motion.p>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
