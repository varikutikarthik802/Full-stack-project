import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
    const { dark, toggle } = useTheme();

    return (
        <motion.button
            onClick={toggle}
            className="relative w-14 h-7 rounded-full p-1 transition-colors duration-500"
            style={{
                background: dark
                    ? 'linear-gradient(135deg, #1e1b4b, #312e81)'
                    : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
        >
            <motion.div
                className="w-5 h-5 rounded-full bg-white shadow-lg flex items-center justify-center text-xs"
                animate={{ x: dark ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
                {dark ? '🌙' : '☀️'}
            </motion.div>
        </motion.button>
    );
}
