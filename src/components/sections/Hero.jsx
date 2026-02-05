import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useTypewriter } from '../../hooks';
import { ScrollIndicator } from '../ui';

/**
 * Hero section with romantic headline and typing animation
 */
const Hero = () => {
  const descriptions = [
    "The most beautiful soul I've ever known",
    "My forever and always",
    "The reason I smile every day",
    "My butterfly, my everything",
    "The love of my life",
  ];

  const { displayText, isComplete } = useTypewriter(
    descriptions[0],
    60,
    1500
  );

  const scrollToContent = () => {
    const nextSection = document.getElementById('how-we-met');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/hero/hero-background.png)',
            backgroundPosition: 'center center',
          }}
        />
        {/* Violet overlay for text visibility - consistent purple throughout */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/75 via-purple-800/70 to-purple-900/75" />
        {/* Bottom gradient with violet tones for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-[#1a0b2e] via-purple-950/60 to-transparent" />
      </div>

      {/* Background gradient glow (subtle now with background image) */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
          style={{
            background: 'radial-gradient(circle, rgba(232, 121, 249, 0.15) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-10 md:left-20 z-10"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Heart className="w-8 h-8 text-romantic-pink/40 drop-shadow-glow" />
      </motion.div>
      <motion.div
        className="absolute top-40 right-10 md:right-32 z-10"
        animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Sparkles className="w-10 h-10 text-romantic-blush/40 drop-shadow-glow" />
      </motion.div>
      <motion.div
        className="absolute bottom-40 left-20 z-10"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <Heart className="w-6 h-6 text-romantic-glow/40 fill-romantic-glow/40 drop-shadow-glow" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Tag */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink mb-8 backdrop-blur-md shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Heart className="w-4 h-4 text-romantic-pink animate-heart-beat" />
          <span className="text-sm text-romantic-blush font-medium">A Love Story</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-display mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="block text-white mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            Our Story, Our Journey,
          </span>
          <span className="gradient-text-romantic drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            Our Forever
          </span>
          <motion.span
            className="inline-block ml-2"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto font-modern drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Every moment with you is a treasure, every memory a blessing.
          This is our journey, told with all my heart.
        </motion.p>

        {/* Typing animation */}
        <motion.div
          className="h-16 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-2xl md:text-3xl font-handwritten text-romantic-pink drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            For Navii -{' '}
            <span className="text-romantic-blush">{displayText}</span>
            {!isComplete && <span className="typing-cursor" />}
          </p>
        </motion.div>

        {/* Butterfly decoration */}
        <motion.div
          className="mt-8 mb-16"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: 'spring' }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="60" height="60" viewBox="0 0 64 64" className="mx-auto drop-shadow-[0_0_10px_rgba(232,121,249,0.5)]">
              <defs>
                <linearGradient id="butterflyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e879f9" />
                  <stop offset="50%" stopColor="#f0abfc" />
                  <stop offset="100%" stopColor="#ff6b9d" />
                </linearGradient>
              </defs>
              <path
                fill="url(#butterflyGrad)"
                d="M32 8c-8 0-16 8-20 20-4 12-2 24 4 28 4 2 8 0 12-4v8c0 2 2 4 4 4s4-2 4-4v-8c4 4 8 6 12 4 6-4 8-16 4-28-4-12-12-20-20-20zm-16 36c-2-2-2-8 0-16s6-14 10-14c-2 4-4 10-4 16s2 12 4 16c-4 0-8-2-10-2zm32 0c-2 0-6 2-10 2 2-4 4-10 4-16s-2-12-4-16c4 0 8 6 10 14s2 14 0 16z"
              />
            </svg>
          </motion.div>
          <p className="text-sm text-white/70 mt-2 font-handwritten drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            My Butterfly
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator onClick={scrollToContent} text="Begin our journey" />

      {/* Bottom gradient fade - with violet tones */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-romantic-dark to-transparent z-10" />
    </section>
  );
};

export default Hero;
