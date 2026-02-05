import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Confetti explosion effect with hearts
 */
const ConfettiExplosion = ({ trigger, duration = 3000, particleCount = 50 }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (trigger) {
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        color: ['#e879f9', '#f0abfc', '#ff6b9d', '#ff4d6d', '#c026d3'][
          Math.floor(Math.random() * 5)
        ],
        size: Math.random() * 15 + 5,
        rotation: Math.random() * 360,
        type: Math.random() > 0.5 ? 'heart' : 'circle',
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => {
        setParticles([]);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [trigger, particleCount, duration]);

  return (
    <AnimatePresence>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed pointer-events-none z-[200]"
          style={{
            left: particle.x,
            top: '50%',
          }}
          initial={{
            y: 0,
            x: 0,
            scale: 0,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: [0, -200 - Math.random() * 300, window.innerHeight],
            x: [0, (Math.random() - 0.5) * 400, (Math.random() - 0.5) * 600],
            scale: [0, 1, 0.5],
            rotate: [0, particle.rotation, particle.rotation * 2],
            opacity: [1, 1, 0],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: duration / 1000,
            ease: 'easeOut',
          }}
        >
          {particle.type === 'heart' ? (
            <svg
              width={particle.size}
              height={particle.size}
              viewBox="0 0 24 24"
              fill={particle.color}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <div
              className="rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
              }}
            />
          )}
        </motion.div>
      ))}
    </AnimatePresence>
  );
};

export default ConfettiExplosion;
