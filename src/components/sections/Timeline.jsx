import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks';
import { Heart, MessageCircle, Sparkles, Star, Gift, Frown, Smile, Calendar, GraduationCap } from 'lucide-react';

/**
 * Animated relationship timeline
 * UPDATE the events with your actual relationship milestones!
 */
const Timeline = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const timelineEvents = [
    {
      icon: Sparkles,
      date: 'The Beginning',
      title: '🌸 When Everything Started',
      description: 'Our story began at Gatik Junior College. The first time I saw you, something felt different. I waved at you… and from that day, every time I saw you, I kept waving, hoping you would notice me a little more. Finally, one day, I gathered courage and texted you on Instagram with a simple "Hi". That small message unknowingly became the start of the most beautiful chapter of my life.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: MessageCircle,
      date: 'First Month',
      title: '💬 Becoming Best Friends',
      description: 'From that first conversation, everything felt natural between us. Within just three days, we became unbelievably close. It felt like we had known each other forever. Soon, we became inseparable best friends. We shared everything… happiness, random talks, jokes, secrets, and every small moment of our daily lives. Even though we called it friendship, deep inside, both of us had already started falling for each other from the very first month we met… we just never said it out loud.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Frown,
      date: 'After A Year',
      title: '💔 The Hardest Goodbye',
      description: 'After almost a year of being best friends, life tested us. I had to leave the college and join another college for two months. The day I left… you cried for me. Seeing you cry made me realize how deeply you mattered to me. That moment hit me harder than anything else, and I understood how special our bond truly was. And maybe destiny wanted us together… because after two months, I returned back to the same college.',
      color: 'from-gray-500 to-gray-600',
    },
    {
      icon: Heart,
      date: 'After Return',
      title: '❤️ Best Friends… But Something More',
      description: 'After I came back, we continued being best friends… at least that\'s what we told everyone. But deep down, our hearts already knew the truth. Our care, our attachment, and the way we couldn\'t stay without talking to each other showed that our bond had grown into something much deeper.',
      color: 'from-romantic-pink to-romantic-glow',
    },
    {
      icon: Star,
      date: '10th August',
      title: '💍 The Day That Changed Everything',
      description: 'Then came the most special day of our story. On 10th August, during our 12th class, you surprised me by proposing to me. You thought I would propose anyway… but you took the step first, and honestly, that moment became one of the happiest memories of my life. That day, our friendship officially turned into our relationship… and our real love story began.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: GraduationCap,
      date: '3 Years',
      title: '🌍 The Long Distance Chapter',
      description: 'Soon, life gave us another challenge. I moved to Parul University, Gujarat, while you stayed back in Hyderabad. Those three years of long distance were probably the toughest phase of our relationship. We had misunderstandings, fights, emotional days, and moments where everything felt overwhelming. But along with that, we also had countless beautiful moments, late night talks, endless support, and unconditional love that kept us strong. No matter how busy or far life took us, I made sure to travel from Vadodara to Hyderabad every one or two months… just to see you, because every kilometer felt worth it for you.',
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: Smile,
      date: 'This Year',
      title: '🌱 Growing Together',
      description: 'The last three years taught us a lot about love, patience, and understanding. Yes… we had rough phases. Yes… we had moments where things felt difficult. But we never gave up on each other. This year feels different. I started understanding you better. You started understanding me better. We are learning to communicate, trust, and love in a healthier and stronger way.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Calendar,
      date: '5 Years Together',
      title: '💫 Us… Now and Forever',
      description: 'Today, after 5 beautiful years, we are still standing together stronger, closer, and more mature than ever. Our relationship is not perfect… But it is real, strong, and filled with love that keeps growing every single day. And honestly… our love story feels different, special, and uniquely ours ❤️',
      color: 'from-romantic-pink to-romantic-heart',
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-romantic-purple/20 to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-romantic-pink text-sm tracking-wider uppercase mb-4 block">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">Relationship </span>
            <span className="gradient-text-romantic">Timeline</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Every moment we've shared has been a stepping stone to forever.
            Here's our beautiful journey together.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line - centered on desktop, left on mobile */}
          <div className="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-romantic-pink via-romantic-blush to-romantic-deeper" />

          {/* Timeline events */}
          <div className="space-y-8 md:space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                {/* Mobile layout - stacked vertically */}
                <div className="md:hidden flex items-start gap-4">
                  {/* Timeline dot */}
                  <motion.div
                    className="flex-shrink-0 z-10"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}>
                      <event.icon className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    className="glass p-5 rounded-2xl hover:border-romantic-pink/30 transition-all duration-300 flex-1"
                    whileHover={{ y: -5 }}
                  >
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${event.color} text-white mb-3`}>
                      {event.date}
                    </span>
                    <h3 className="text-lg font-display text-white mb-2">{event.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{event.description}</p>
                  </motion.div>
                </div>

                {/* Desktop layout - alternating sides */}
                <div className="hidden md:flex items-center justify-between">
                  {/* Left side */}
                  <div className="w-5/12 pr-8">
                    {index % 2 === 0 && (
                      <motion.div
                        className="glass p-6 rounded-2xl hover:border-romantic-pink/30 transition-all duration-300 text-right"
                        whileHover={{ y: -5, scale: 1.02 }}
                      >
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${event.color} text-white mb-3`}>
                          {event.date}
                        </span>
                        <h3 className="text-xl font-display text-white mb-2">{event.title}</h3>
                        <p className="text-white/60 text-sm">{event.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Timeline dot */}
                  <motion.div
                    className="flex-shrink-0 z-10"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}>
                      <event.icon className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>

                  {/* Right side */}
                  <div className="w-5/12 pl-8">
                    {index % 2 !== 0 && (
                      <motion.div
                        className="glass p-6 rounded-2xl hover:border-romantic-pink/30 transition-all duration-300 text-left"
                        whileHover={{ y: -5, scale: 1.02 }}
                      >
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${event.color} text-white mb-3`}>
                          {event.date}
                        </span>
                        <h3 className="text-xl font-display text-white mb-2">{event.title}</h3>
                        <p className="text-white/60 text-sm">{event.description}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-12 h-12 text-romantic-pink mx-auto fill-romantic-pink" />
          </motion.div>
          <p className="text-romantic-blush font-handwritten text-xl mt-4">
            And our story continues...
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
