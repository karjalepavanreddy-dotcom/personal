import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Gift, RefreshCw, X } from 'lucide-react';
import { useScrollReveal } from '../../hooks';
import { ConfettiExplosion, GlassCard } from '../ui';

/**
 * Interactive fun section with mini games and surprises
 */
const InteractiveFun = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const [showSecretNote, setShowSecretNote] = useState(false);
  const [heartClicked, setHeartClicked] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showPhotos, setShowPhotos] = useState(false);

  // Your actual photos for heart explosion
  const photos = [
    '/images/interactive-fun/file_00000000cca471fab2d4f568ade79c3c.png',
    '/images/interactive-fun/IMG_20260203_204115_408.jpg',
    '/images/interactive-fun/IMG_4257.jpg',
    '/images/interactive-fun/IMG-20260116-WA0076.jpg',
  ];

  // UPDATE: Add your own secret love notes!
  const secretNotes = [
    "I stared at your profile for so long before texting you. I typed \"hi\" at least five times and deleted it. My heart was racing, my hands were shaking, and I had no idea that one message would change my entire life.",
    "The day I saw you cry when I was leaving college… that's when I knew I was already too deep. I didn't just like you anymore ...I was completely in love with you.",
    "There were nights I acted strong on calls, but missed you more than I showed. Distance was hard… but losing you was never an option in my mind.",
  ];

  // Love quotes
  const loveQuotes = [
    { quote: "You are my today and all of my tomorrows.", author: "Leo Christopher" },
    { quote: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
    { quote: "I have found the one whom my soul loves.", author: "Song of Solomon" },
    { quote: "Whatever our souls are made of, his and mine are the same.", author: "Emily Brontë" },
    { quote: "You are the finest, loveliest, tenderest person I have ever known.", author: "F. Scott Fitzgerald" },
    { quote: "I would rather share one lifetime with you than face all the ages of this world alone.", author: "J.R.R. Tolkien" },
  ];

  const getRandomNote = () => {
    return secretNotes[Math.floor(Math.random() * secretNotes.length)];
  };

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % loveQuotes.length);
  };

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Confetti when heart is clicked */}
      <ConfettiExplosion trigger={heartClicked} particleCount={60} />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-romantic-purple/10 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-romantic-pink text-sm tracking-wider uppercase mb-4 block">
            Have Some Fun
          </span>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">Interactive </span>
            <span className="gradient-text-romantic">Surprises</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Click around and discover some hidden surprises I made just for you!
          </p>
        </motion.div>

        {/* Interactive elements grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Secret Love Note */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="text-center h-full" variant="pink">
              <div className="mb-4">
                <Gift className="w-12 h-12 text-romantic-pink mx-auto" />
              </div>
              <h3 className="text-xl font-display text-white mb-3">Secret Love Note</h3>
              <p className="text-white/60 text-sm mb-6">
                Click to reveal a secret message I have for you
              </p>
              <motion.button
                onClick={() => setShowSecretNote(true)}
                className="btn-romantic w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Reveal Secret
                </span>
              </motion.button>
            </GlassCard>
          </motion.div>

          {/* Click Heart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="text-center h-full" variant="pink">
              <div className="mb-4">
                <motion.div
                  animate={heartClicked ? { scale: [1, 1.5, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Heart className="w-12 h-12 text-romantic-heart mx-auto fill-romantic-heart/50" />
                </motion.div>
              </div>
              <h3 className="text-xl font-display text-white mb-3">Heart Explosion</h3>
              <p className="text-white/60 text-sm mb-6">
                Click the heart and watch the magic happen!
              </p>
              <motion.button
                onClick={() => {
                  setHeartClicked(true);
                  setShowPhotos(true);
                  setTimeout(() => setHeartClicked(false), 100);
                  setTimeout(() => setShowPhotos(false), 3000);
                }}
                className="relative w-24 h-24 mx-auto"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-romantic-heart/20"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Heart className="w-full h-full text-romantic-heart fill-romantic-heart drop-shadow-lg" />
              </motion.button>
            </GlassCard>
          </motion.div>

          {/* Quote Generator */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="text-center h-full flex flex-col" variant="pink">
              <div className="mb-4">
                <Sparkles className="w-12 h-12 text-romantic-blush mx-auto" />
              </div>
              <h3 className="text-xl font-display text-white mb-3">Love Quote</h3>
              <div className="flex-1 flex items-center justify-center mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuote}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center"
                  >
                    <p className="text-white/80 text-sm italic mb-2">
                      "{loveQuotes[currentQuote].quote}"
                    </p>
                    <p className="text-romantic-pink text-xs">
                      {loveQuotes[currentQuote].author}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <motion.button
                onClick={nextQuote}
                className="btn-romantic w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  New Quote
                </span>
              </motion.button>
            </GlassCard>
          </motion.div>
        </div>

        {/* Fun fact */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <p className="text-white/40 text-sm">
            Fun fact: I spent hours making this website just for you, my butterfly 🦋
          </p>
        </motion.div>
      </div>

      {/* Photo Explosion Animation */}
      <AnimatePresence>
        {showPhotos && (
          <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
            {photos.map((photo, index) => {
              const angle = (index * 90) - 45; // Spread photos in different directions
              const distance = 300;
              const x = Math.cos((angle * Math.PI) / 180) * distance;
              const y = Math.sin((angle * Math.PI) / 180) * distance;

              return (
                <motion.div
                  key={index}
                  className="absolute w-32 h-32 rounded-lg overflow-hidden shadow-2xl"
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 0,
                    rotate: 0,
                    opacity: 1
                  }}
                  animate={{
                    x: x,
                    y: y + 500, // Fall down
                    scale: [0, 1.2, 1],
                    rotate: [0, (index % 2 === 0 ? 360 : -360)],
                    opacity: [1, 1, 0]
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 2.5,
                    ease: "easeIn",
                    times: [0, 0.3, 1]
                  }}
                >
                  <img
                    src={photo}
                    alt={`Memory ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Secret Note Modal */}
      <AnimatePresence>
        {showSecretNote && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecretNote(false)}
          >
            <div className="absolute inset-0 bg-romantic-dark/90 backdrop-blur-xl" />

            <motion.div
              className="relative z-10 max-w-md w-full glass-pink p-8 rounded-2xl text-center"
              initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 5 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowSecretNote(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white/70" />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <span className="text-6xl">💝</span>
              </motion.div>

              <motion.h3
                className="text-2xl font-handwritten text-romantic-blush mt-4 mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                A Secret Just For You
              </motion.h3>

              <motion.p
                className="text-white text-lg leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {getRandomNote()}
              </motion.p>

              <motion.div
                className="mt-6 flex justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  >
                    <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default InteractiveFun;
