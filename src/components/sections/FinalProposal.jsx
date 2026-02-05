import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';
import { useScrollReveal } from '../../hooks';
import { ConfettiExplosion } from '../ui';

/**
 * Final emotional proposal section
 * The grand finale of the love story
 */
const FinalProposal = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [showModal, setShowModal] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const handleYesClick = () => {
    setAnswered(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 100);
  };

  return (
    <section className="section-padding relative overflow-hidden min-h-screen flex items-center" ref={ref}>
      {/* Confetti */}
      <ConfettiExplosion trigger={confetti} particleCount={100} duration={4000} />

      {/* Background */}
      <div className="absolute inset-0">
        {/* Large glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(circle, rgba(232, 121, 249, 0.2) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Floating hearts in background */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, -10, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Heart className="w-4 h-4 text-romantic-pink/20 fill-romantic-pink/20" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center px-4">
        {/* Butterfly animation */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <svg width="100" height="100" viewBox="0 0 64 64" className="mx-auto drop-shadow-2xl">
              <defs>
                <linearGradient id="finalButterflyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e879f9" />
                  <stop offset="50%" stopColor="#f0abfc" />
                  <stop offset="100%" stopColor="#ff6b9d" />
                </linearGradient>
              </defs>
              <path
                fill="url(#finalButterflyGrad)"
                d="M32 8c-8 0-16 8-20 20-4 12-2 24 4 28 4 2 8 0 12-4v8c0 2 2 4 4 4s4-2 4-4v-8c4 4 8 6 12 4 6-4 8-16 4-28-4-12-12-20-20-20zm-16 36c-2-2-2-8 0-16s6-14 10-14c-2 4-4 10-4 16s2 12 4 16c-4 0-8-2-10-2zm32 0c-2 0-6 2-10 2 2-4 4-10 4-16s-2-12-4-16c4 0 8 6 10 14s2 14 0 16z"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Main question */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display mb-6">
            <span className="text-white block mb-2">Will You Always Be</span>
            <span className="gradient-text-romantic">My Butterfly?</span>
          </h2>
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="text-xl text-white/70 mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          Through every season, every storm, every beautiful moment -
          I want you by my side, forever and always.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
        >
          <motion.button
            onClick={() => setShowModal(true)}
            className="relative group px-12 py-5 rounded-full text-xl font-semibold text-white overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Button background */}
            <div className="absolute inset-0 bg-gradient-to-r from-romantic-pink via-romantic-glow to-romantic-heart" />

            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />

            {/* Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-romantic-pink via-romantic-glow to-romantic-heart blur-xl" />
            </div>

            {/* Content */}
            <span className="relative flex items-center gap-3">
              <Heart className="w-6 h-6 fill-white" />
              Click Here, My Love
              <Sparkles className="w-5 h-5" />
            </span>
          </motion.button>
        </motion.div>

        {/* Hearts decoration */}
        <motion.div
          className="flex justify-center gap-4 mt-12"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            >
              <Heart
                className="text-romantic-pink fill-romantic-pink"
                style={{ width: 20 + i * 4, height: 20 + i * 4 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Final Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-romantic-dark/95 backdrop-blur-xl"
              onClick={() => !answered && setShowModal(false)}
            />

            {/* Modal content */}
            <motion.div
              className="relative z-10 max-w-lg w-full glass-pink p-8 md:p-12 rounded-3xl text-center"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-white/70" />
              </button>

              <AnimatePresence mode="wait">
                {!answered ? (
                  <motion.div
                    key="question"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    {/* Heart animation */}
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="mb-6"
                    >
                      <Heart className="w-20 h-20 text-romantic-heart fill-romantic-heart mx-auto drop-shadow-2xl" />
                    </motion.div>

                    <h3 className="text-3xl font-handwritten text-romantic-blush mb-4">
                      My Dearest Navii...
                    </h3>

                    <p className="text-white/80 mb-8 leading-relaxed">
                      From the moment you came into my life, everything changed for the better.
                      You are my sunshine on cloudy days, my comfort in times of trouble,
                      and my greatest blessing. I want to spend every moment making you happy.
                    </p>

                    <p className="text-xl text-white mb-8 font-display">
                      Will you be mine, forever?
                    </p>

                    <div className="flex gap-4 justify-center">
                      <motion.button
                        onClick={handleYesClick}
                        className="px-10 py-4 rounded-full bg-gradient-to-r from-romantic-pink to-romantic-heart text-white font-semibold text-lg shadow-lg"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(232, 121, 249, 0.5)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Yes, Forever! 💕
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="answer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8"
                  >
                    {/* Celebration */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                    >
                      <span className="text-8xl">🦋</span>
                    </motion.div>

                    <motion.h3
                      className="text-4xl font-handwritten text-romantic-blush mt-6 mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      I Love You So Much!
                    </motion.h3>

                    <motion.p
                      className="text-white/80 text-lg mb-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      You just made me the happiest person alive.
                      <br />
                      Thank you for being my everything, my butterfly.
                    </motion.p>

                    <motion.div
                      className="flex justify-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      {[...Array(7)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            y: [0, -15, 0],
                            rotate: [0, 10, -10, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        >
                          <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink" />
                        </motion.div>
                      ))}
                    </motion.div>

                    <motion.p
                      className="mt-8 text-2xl font-handwritten text-white"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      Forever Yours,
                      <br />
                      <span className="text-romantic-pink">Your Love</span> ❤️
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FinalProposal;
