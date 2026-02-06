import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ZoomIn } from 'lucide-react';
import { useScrollReveal } from '../../hooks';

/**
 * Pinterest-style memory gallery with lightbox
 * Beautiful masonry grid with varying heights
 */
const MemoryGallery = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const [selectedImage, setSelectedImage] = useState(null);

  // Your actual photos - mix of tall and short for beautiful layout
  const memories = [
    {
      id: 1,
      src: '/images/memory-gallery/Snapchat-1312760483.jpg',
      caption: 'Beautiful moments together',
      height: 'tall', // Big
    },
    {
      id: 2,
      src: '/images/memory-gallery/20250916_145002.jpg',
      caption: 'Our special day',
      height: 'short', // Small
    },
    {
      id: 3,
      src: '/images/memory-gallery/Snapchat-537390343.jpg',
      caption: 'Your lovely smile',
      height: 'medium',
    },
    {
      id: 4,
      src: '/images/memory-gallery/IMG20241108152618.jpg',
      caption: 'Forever memories',
      height: 'tall', // Big
    },
    {
      id: 5,
      src: '/images/memory-gallery/Snapchat-1476724669.jpg',
      caption: 'My favorite person',
      height: 'short', // Small
    },
    {
      id: 6,
      src: '/images/memory-gallery/20250916_145011.jpg',
      caption: 'Pure happiness',
      height: 'tall', // Big
    },
    {
      id: 7,
      src: '/images/memory-gallery/Snapchat-852439707.jpg',
      caption: 'Making memories',
      height: 'medium',
    },
    {
      id: 8,
      src: '/images/memory-gallery/20250916_150632 (1).jpg',
      caption: 'Together forever',
      height: 'short', // Small
    },
  ];

  const getHeightClass = (height) => {
    switch (height) {
      case 'tall':
        return 'row-span-3'; // Big photos
      case 'short':
        return 'row-span-2'; // Small photos
      default:
        return 'row-span-2'; // Medium photos
    }
  };

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-romantic-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10 px-4">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-romantic-pink text-sm tracking-wider uppercase mb-4 block">
            Captured Moments
          </span>
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="text-white">Memory </span>
            <span className="gradient-text-romantic">Gallery</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Every picture tells a story of our love. These are the moments
            I'll treasure forever.
          </p>
        </motion.div>

        {/* Premium masonry grid - all vertical photos */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[120px]"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg ${getHeightClass(memory.height)}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: "easeOut"
              }}
              onClick={() => setSelectedImage(memory)}
              whileHover={{ scale: 1.03, y: -5 }}
              style={{
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* Image with elegant border */}
              <div className="absolute inset-0 p-[2px] bg-gradient-to-b from-romantic-pink/30 to-purple-500/30 rounded-2xl">
                <img
                  src={memory.src}
                  alt={memory.caption}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Premium overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-dark/90 via-romantic-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-handwritten leading-relaxed">
                    {memory.caption}
                  </p>
                </div>
              </div>

              {/* Zoom icon - top right */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                <div className="p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-xl">
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Heart icon - top left */}
              <motion.div
                className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300"
                whileHover={{ scale: 1.2 }}
              >
                <div className="p-2 rounded-full bg-romantic-pink/30 backdrop-blur-md border border-romantic-pink/50 shadow-xl">
                  <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
                </div>
              </motion.div>

              {/* Subtle shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Elegant hint */}
        <motion.p
          className="text-center mt-12 text-white/50 text-sm font-modern"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          ✨ Click on any photo to view it larger
        </motion.p>
      </div>

      {/* Crystal Clear Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Dark backdrop - NO BLUR on backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Close button - top right */}
            <motion.button
              className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300"
              onClick={() => setSelectedImage(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>

            {/* Image container - CLEAR and SIMPLE */}
            <motion.div
              className="relative z-[105] w-full max-w-6xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Full quality image - NO NESTED DIVS */}
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
                className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
                style={{
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 100px rgba(232, 121, 249, 0.3)',
                }}
              />

              {/* Caption below image */}
              <motion.div
                className="mt-6 flex items-center justify-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink flex-shrink-0" />
                <p className="text-white font-handwritten text-lg md:text-xl text-center">
                  {selectedImage.caption}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MemoryGallery;
