import { motion } from 'framer-motion';

export default function AnimatedTitle({ text, className = '', delay = 0 }) {
    const letters = text.split('');

    return (
        <motion.div className={`flex flex-wrap justify-center ${className}`}>
            {letters.map((letter, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                        delay: delay + i * 0.06,
                        duration: 0.5,
                        ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    className="inline-block"
                >
                    {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
            ))}
        </motion.div>
    );
}
