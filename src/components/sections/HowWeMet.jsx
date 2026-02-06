import { motion } from 'framer-motion';
import { MapPin, Eye, MessageCircle, Heart } from 'lucide-react';
import { useScrollReveal } from '../../hooks';
import { GlassCard } from '../ui';

/**
 * How We Met section with storytelling cards
 * UPDATE the content with your actual story!
 */
const HowWeMet = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  const storyCards = [
    {
      icon: MapPin,
      title: '💜 Where We Met',
      content: "We met in our college, Gatik Junior College, and honestly, it started with something very simple… but very special to me. The first time I saw you, I waved my hand at you. After that, every time I saw you, I kept waving, hoping you would notice me a little more each day.\n\nThen one fine day, gathering all my courage, I texted you on Instagram with a simple \"Hiii\"… not knowing that this small message would become the start of something so beautiful in my life.",
    },
    {
      icon: Eye,
      title: '👀 First Glance',
      content: "The first time I saw you, I was completely stunned. I remember thinking like… \"Is a paneer cube walking towards me?\" 😭\nIt sounds funny, but that's how pure and adorable you looked to me.\n\nI couldn't stop thinking about you, so I asked your classmates about you. When they told me your name was Navya, something just clicked inside me. That moment felt like love at first sight, even though I didn't fully understand it back then.",
    },
    {
      icon: MessageCircle,
      title: '💬 First Conversation',
      content: "Like I said, it all began with that Instagram text. What surprised me the most was how naturally we connected. Within just three days, it felt like we had known each other forever.\n\nWe laughed, shared stories, talked nonstop, and slowly, without even realizing it… you became my best friend someone I never wanted to lose.",
    },
    {
      icon: Heart,
      title: '❤️ Falling For You',
      content: "As we became best friends, I got to know you closely… your personality, your kindness, your little habits, your smile, your beauty everything about you felt magical to me.\n\nThe more time I spent with you, the more I found myself falling for you. It wasn't sudden… it happened slowly, naturally, and beautifully. And honestly, it's the best feeling I have ever experienced.",
    },
  ];

  // Photos for the How We Met section
  const photos = [
    '/images/how-we-met/1000063093.jpg',
    '/images/how-we-met/Snapchat-830643 (1).jpg',
    '/images/how-we-met/IMG20240717150856-_1_.jpg',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="how-we-met"
      className="section-padding relative overflow-hidden"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-romantic-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10 px-4">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block text-romantic-pink text-sm tracking-wider uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            The Beginning
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">How We </span>
            <span className="gradient-text-romantic">Met</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Every great love story has a beautiful beginning. Ours started like a scene
            from a dream I never knew I had.
          </p>
        </motion.div>

        {/* Story cards grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {storyCards.map((card, index) => (
            <motion.div key={index} variants={cardVariants}>
              <GlassCard className="h-full p-8" hover>
                <div className="flex items-start gap-4">
                  <div className="p-4 rounded-xl bg-romantic-pink/10 border border-romantic-pink/20 flex-shrink-0">
                    <card.icon className="w-7 h-7 text-romantic-pink" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display text-white mb-4">{card.title}</h3>
                    <p className="text-white/70 leading-relaxed text-base whitespace-pre-line">{card.content}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Photo collage */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <GlassCard className="p-8 text-center" variant="pink">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  className="aspect-square rounded-xl overflow-hidden relative group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1 + index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={photo}
                    alt={`Memory ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-romantic-pink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>
            <p className="text-white/40 text-sm font-handwritten">
              Our precious memories together
            </p>
          </GlassCard>
        </motion.div>

        {/* Romantic quote */}
        <motion.blockquote
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="text-2xl md:text-3xl font-handwritten text-romantic-blush italic">
            "It started with a simple wave, a quiet 'hi', and turned into everything I ever wanted."
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default HowWeMet;
