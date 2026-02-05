import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Smile, Music, BookOpen, Coffee, Moon } from 'lucide-react';
import { useScrollReveal } from '../../hooks';

/**
 * Why I Love You section with animated reason cards
 * UPDATE: Add your own personal reasons!
 */
const WhyILoveYou = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  // UPDATE: Replace with your own reasons!
  const reasons = [
    {
      icon: Smile,
      title: 'Your Smile',
      description: 'The way your smile lights up the room and makes everything better.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Heart,
      title: 'Your Kindness',
      description: 'How genuinely kind and caring you are to everyone around you.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Music,
      title: 'Your Laugh',
      description: 'That adorable laugh of yours that I could listen to forever.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Star,
      title: 'Your Dreams',
      description: 'The way you chase your dreams with determination and passion.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: BookOpen,
      title: 'Your Intelligence',
      description: "How smart you are and the way you see the world differently.",
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: Coffee,
      title: 'Little Moments',
      description: 'The simple moments we share that mean the world to me.',
      color: 'from-amber-500 to-yellow-500',
    },
    {
      icon: Moon,
      title: 'Late Night Talks',
      description: 'Our conversations that go on forever because I never want them to end.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Sparkles,
      title: 'Everything',
      description: 'Every little thing about you that makes you uniquely you.',
      color: 'from-romantic-pink to-romantic-glow',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-romantic-pink/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span className="text-4xl">🦋</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">Why I Love </span>
            <span className="gradient-text-romantic">You</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            There are infinite reasons why I fell for you, but here are just a few
            that make my heart skip a beat.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="group"
            >
              <div className="glass p-6 rounded-2xl h-full border border-white/5 hover:border-romantic-pink/30 transition-all duration-300">
                {/* Icon */}
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                >
                  <reason.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-display text-white mb-2 group-hover:text-romantic-pink transition-colors">
                  {reason.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {reason.description}
                </p>

                {/* Hover indicator */}
                <motion.div
                  className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
                  <Heart className="w-3 h-3 text-romantic-pink/70 fill-romantic-pink/70" />
                  <Heart className="w-2 h-2 text-romantic-pink/50 fill-romantic-pink/50" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom message */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="glass-pink p-8 rounded-2xl max-w-2xl mx-auto">
            <motion.div
              className="flex justify-center gap-2 mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                >
                  <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink" />
                </motion.div>
              ))}
            </motion.div>
            <p className="text-2xl font-handwritten text-romantic-blush">
              "The list goes on forever, because everything about you is a reason to love you more."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyILoveYou;
