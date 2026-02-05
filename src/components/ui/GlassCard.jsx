import { motion } from 'framer-motion';

/**
 * Reusable glass morphism card component
 */
const GlassCard = ({
  children,
  className = '',
  variant = 'default',
  hover = true,
  glow = false,
  ...props
}) => {
  const variants = {
    default: 'bg-white/5 border-white/10',
    pink: 'bg-romantic-pink/10 border-romantic-pink/20',
    strong: 'bg-white/10 border-white/15',
  };

  return (
    <motion.div
      className={`
        rounded-2xl p-6
        backdrop-blur-xl
        border
        ${variants[variant]}
        ${glow ? 'glow-pink' : ''}
        ${hover ? 'transition-all duration-300 hover:border-romantic-pink/40 hover:shadow-2xl hover:shadow-romantic-pink/10' : ''}
        ${className}
      `}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
