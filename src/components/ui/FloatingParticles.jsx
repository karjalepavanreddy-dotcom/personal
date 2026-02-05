import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Floating hearts and butterflies particle background
 */
const FloatingParticles = ({ count = 15, type = 'mixed' }) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
      type: type === 'mixed'
        ? Math.random() > 0.5 ? 'heart' : 'butterfly'
        : type,
    }));
  }, [count, type]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, -15, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        >
          {particle.type === 'heart' ? (
            <HeartIcon size={particle.size} />
          ) : (
            <ButterflyIcon size={particle.size} />
          )}
        </motion.div>
      ))}
    </div>
  );
};

// Heart SVG Icon
const HeartIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="rgba(232, 121, 249, 0.3)"
    className="drop-shadow-lg"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Butterfly SVG Icon
const ButterflyIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="rgba(240, 171, 252, 0.3)"
    className="drop-shadow-lg"
  >
    <path d="M32 8c-8 0-16 8-20 20-4 12-2 24 4 28 4 2 8 0 12-4v8c0 2 2 4 4 4s4-2 4-4v-8c4 4 8 6 12 4 6-4 8-16 4-28-4-12-12-20-20-20zm-16 36c-2-2-2-8 0-16s6-14 10-14c-2 4-4 10-4 16s2 12 4 16c-4 0-8-2-10-2zm32 0c-2 0-6 2-10 2 2-4 4-10 4-16s-2-12-4-16c4 0 8 6 10 14s2 14 0 16z" />
  </svg>
);

export default FloatingParticles;
