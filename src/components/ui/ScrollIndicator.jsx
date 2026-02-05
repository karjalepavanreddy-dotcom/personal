import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Animated scroll down indicator
 */
const ScrollIndicator = ({ onClick, text = 'Scroll to explore' }) => {
  return (
    <motion.div
      className="absolute bottom-8 left-0 right-0 flex flex-col items-center cursor-pointer z-20 px-4"
      onClick={onClick}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
    >
      <motion.p
        className="text-sm text-white/50 mb-2 font-modern text-center"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {text}
      </motion.p>

      <motion.div
        className="relative"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-romantic-pink rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      <motion.div
        className="mt-2"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      >
        <ChevronDown className="w-5 h-5 text-romantic-pink/70" />
      </motion.div>
    </motion.div>
  );
};

export default ScrollIndicator;
