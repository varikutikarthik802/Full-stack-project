import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Tooltip Component
 * Provides a sophisticated, animated tooltip for additional contextual data.
 * Features:
 * - Hover-triggered animations
 * - Custom icons and text
 * - Dynamic positioning relative to parent
 */
const Tooltip = ({ content, children, direction = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  const directions = {
    top: '-translate-x-1/2 -top-12 left-1/2 mb-2',
    bottom: '-translate-x-1/2 -bottom-12 left-1/2 mt-2',
    left: '-translate-y-1/2 top-1/2 right-full mr-2',
    right: '-translate-y-1/2 top-1/2 left-full ml-2',
  };

  return (
    <div 
      className="relative flex items-center group cursor-help z-10"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      ref={containerRef}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: direction === 'top' ? 10 : -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: direction === 'top' ? 10 : -10 }}
            className={`absolute ${directions[direction]} z-50 whitespace-nowrap`}
          >
            <div className="bg-slate-900 dark:bg-indigo-900 text-white text-[10px] sm:text-xs font-medium py-1.5 px-3 rounded-lg shadow-xl shadow-indigo-500/10 border border-white/5 flex items-center">
              <span className="mr-1.5 shrink-0">💡</span>
              {content}
              {/* Optional Arrow */}
              <div 
                className={`absolute w-2 h-2 bg-slate-900 dark:bg-indigo-900 border-inherit rotate-45 
                  ${direction === 'top' ? 'left-1/2 -translate-x-1/2 top-full -mt-1' : ''}
                  ${direction === 'bottom' ? 'left-1/2 -translate-x-1/2 bottom-full -mb-1' : ''}
                  ${direction === 'left' ? 'top-1/2 -translate-y-1/2 left-full -ml-1' : ''}
                  ${direction === 'right' ? 'top-1/2 -translate-y-1/2 right-full -mr-1' : ''}
                `} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tooltip;
