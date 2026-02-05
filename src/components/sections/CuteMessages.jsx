import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useScrollReveal } from '../../hooks';

/**
 * Why I Love You - Personal love letters design
 */
const CuteMessages = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const loveReasons = [
    {
      emoji: '🌸',
      title: 'Your Cute Little Face',
      text: 'I love your cute little face more than you know. One look at you and my mood instantly changes — everything feels lighter, happier, better.',
    },
    {
      emoji: '🌊',
      title: 'Your Ocean Eyes',
      text: 'Your eyes feel like oceans — calm, deep, and endless. Every time I look into them, I forget everything else around me.',
    },
    {
      emoji: '🌷',
      title: 'Your Long Hair',
      text: 'Your long hair… honestly, that\'s my favorite. The way it moves, the way it frames your face — I fell for it from the very first day and I still do.',
    },
    {
      emoji: '💫',
      title: 'The Way You Exist',
      text: 'It\'s not just how you look — it\'s how you exist. The way you talk, the way you react, the way you care. You feel rare, like someone the universe made differently.',
    },
    {
      emoji: '🦋',
      title: 'The Comfort You Give',
      text: 'With you, I don\'t have to pretend or hide. I can be completely myself. You make even silence feel safe.',
    },
    {
      emoji: '❤️',
      title: 'The Way You Love Me',
      text: 'The way you love me — even during fights, distance, and tough days — that\'s something I\'ll never take lightly. I see it, I feel it, and I value it deeply.',
    },
    {
      emoji: '🎵',
      title: 'Your Laugh',
      text: 'Your laugh is my favorite sound in the world. It\'s the kind of sound that stays in my mind long after I hear it, and honestly, making you laugh feels like my greatest achievement.',
    },
    {
      emoji: '🌙',
      title: 'Still Falling for You',
      text: 'After five years, I still look at you and fall a little more. And honestly… I don\'t ever want that to stop.',
    },
  ];

  return (
    <section className="relative overflow-hidden py-24 md:py-32" ref={ref}>
      {/* Dark romantic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-dark via-purple-950/40 to-romantic-dark" />

      {/* Soft glow orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-romantic-pink/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-romantic-pink/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-5xl md:text-7xl font-display mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-white">Why I </span>
            <span className="gradient-text-romantic">Love You</span>
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl font-handwritten text-romantic-blush mt-4"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Because every little thing about you is magic ✨
          </motion.p>

          <motion.div
            className="mt-8 inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
              <span className="font-handwritten">For you, my butterfly</span>
              <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
            </div>
          </motion.div>
        </motion.div>

        {/* Love Notes - Polaroid/Letter Style */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {loveReasons.map((reason, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={
                isVisible
                  ? {
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 cursor-pointer group overflow-hidden"
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  borderColor: 'rgba(232, 121, 249, 0.4)',
                }}
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  y: {
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-romantic-pink via-romantic-glow to-romantic-heart opacity-50 group-hover:opacity-100 transition-opacity" />

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-romantic-pink/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Soft inner shadow */}
                <div className="absolute inset-0 rounded-2xl shadow-inner opacity-0 group-hover:opacity-20 transition-opacity" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Emoji */}
                  <motion.div
                    className="text-5xl mb-4 text-center"
                    animate={
                      hoveredIndex === index
                        ? {
                            scale: [1, 1.2, 1],
                            rotate: [0, -10, 10, 0],
                          }
                        : {}
                    }
                    transition={{ duration: 0.6 }}
                  >
                    {reason.emoji}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-display text-center mb-4 bg-gradient-to-r from-romantic-pink via-romantic-blush to-white bg-clip-text text-transparent">
                    {reason.title}
                  </h3>

                  {/* Divider */}
                  <div className="flex items-center gap-2 justify-center mb-4">
                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-romantic-pink/50 to-transparent" />
                    <Heart className="w-3 h-3 text-romantic-pink/60 fill-romantic-pink/60" />
                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-romantic-pink/50 to-transparent" />
                  </div>

                  {/* Text */}
                  <p className="text-white/85 text-sm leading-relaxed text-center font-modern">
                    {reason.text}
                  </p>
                </div>

                {/* Corner decorations */}
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-romantic-pink/20 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-romantic-pink/20 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Sparkle on hover */}
                {hoveredIndex === index && (
                  <motion.div
                    className="absolute top-4 right-4 text-xl"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      rotate: [0, 180],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  >
                    ✨
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Message Card */}
        <motion.div
          className="mt-20 md:mt-24 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div
            className="inline-block relative"
            whileHover={{ scale: 1.02 }}
          >
            <div className="glass-pink p-8 md:p-12 rounded-3xl max-w-3xl relative overflow-hidden border border-romantic-pink/20">
              {/* Animated gradient border */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-50"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(232, 121, 249, 0.3), transparent)',
                }}
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Soft glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-romantic-pink/5 to-purple-500/5 rounded-3xl blur-xl" />

              <div className="relative z-10">
                <motion.div
                  className="text-6xl mb-6"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  💕
                </motion.div>

                <p className="text-2xl md:text-3xl font-handwritten text-romantic-blush leading-relaxed mb-6">
                  "Every little detail about you is a reason I fell in love.
                  And every day, I find new reasons to fall even deeper."
                </p>

                <div className="flex items-center justify-center gap-2 text-white/50 text-sm">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💌
                  </motion.div>
                  <span className="font-handwritten">Forever Yours, My Butterfly</span>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    🦋
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Decorative hearts around the card */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  top: i < 2 ? '-20px' : 'auto',
                  bottom: i >= 2 ? '-20px' : 'auto',
                  left: i % 2 === 0 ? '10%' : 'auto',
                  right: i % 2 === 1 ? '10%' : 'auto',
                }}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                <Heart className="w-6 h-6 text-romantic-pink/40 fill-romantic-pink/40" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CuteMessages;
