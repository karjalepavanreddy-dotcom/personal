import { motion } from 'framer-motion';
import { Star, Home, Heart, Sunrise, Map, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../../hooks';

/**
 * Future Together section with dreams and aspirations
 * UPDATE: Add your own dreams for the future!
 */
const FutureTogether = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  // UPDATE: Add your own future dreams!
  const futureDreams = [
    { icon: Heart, text: 'Building our dream life together' },
    { icon: Sparkles, text: 'Getting married and choosing forever' },
    { icon: Home, text: 'Creating a luxurious, peaceful home' },
    { icon: Map, text: 'Late-night drives in our BMW' },
    { icon: Sunrise, text: 'Raising two beautiful souls' },
    { icon: Star, text: 'Growing old, still in love' },
  ];

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Starry background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-dark/50 via-transparent to-romantic-dark/50" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">Our </span>
            <span className="gradient-text-romantic">Future Together</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            When I close my eyes and dream about the future, you're in every single one.
          </p>
        </motion.div>

        {/* Main content */}
        <motion.div
          className="glass p-8 md:p-12 rounded-3xl"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {/* Emotional paragraph */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-modern">
              My dearest <span className="text-romantic-pink font-handwritten text-3xl">Navii</span>,
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-6">
              When I think about the future, I don't imagine an easy life... I imagine a meaningful one, built with you.
              Right now, I'm working harder than ever, chasing my dreams with one clear reason in my heart: to give you a life where you never have to worry, where you feel secure, proud, and loved every single day.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-4">
              I want to become successful, not just for myself, but so I can make you rich in happiness, comfort, and everything you deserve. Every late night, every struggle, every sacrifice... it's all for our future.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-4">
              My biggest dream is simple and strong: to marry you first, to make you my forever officially, and to start our life together the right way.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-4">
              I imagine us living in a beautiful, luxurious home... a place filled with laughter, warmth, and peace.
              A home where every corner has our memories, where arguments end in hugs, and where love always wins.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-4">
              I dream about buying my BMW M4 Competition, not just for the car... but for that first long drive with you sitting beside me, music playing, hands intertwined, smiling at how far we've come together.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mt-4">
              And one day, I see us becoming parents ...raising two beautiful babies, teaching them love, values, and strength, just like we learned together. A family built on trust, respect, and unconditional love.
            </p>
          </motion.div>

          {/* Future dreams grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
          >
            {futureDreams.map((dream, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-romantic-pink/10 transition-colors group"
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-2 rounded-lg bg-romantic-pink/20 group-hover:bg-romantic-pink/30 transition-colors">
                  <dream.icon className="w-5 h-5 text-romantic-pink" />
                </div>
                <span className="text-white/80 text-sm">{dream.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Promise */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2 }}
          >
            <div className="inline-block glass-pink p-6 rounded-2xl">
              <Sparkles className="w-8 h-8 text-romantic-pink mx-auto mb-3" />
              <p className="text-xl md:text-2xl font-handwritten text-romantic-blush">
                "I promise to work hard today, so we can live peacefully tomorrow ....together, always."
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating stars decoration */}
        <div className="relative mt-12 h-24 flex items-center justify-center">
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: `${10 + i * 13}%` }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Star
                className={`text-yellow-${300 + (i % 3) * 100} fill-yellow-${300 + (i % 3) * 100}`}
                style={{ width: 12 + (i % 3) * 4, height: 12 + (i % 3) * 4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureTogether;
