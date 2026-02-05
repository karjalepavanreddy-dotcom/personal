import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// UI Components
import {
  CursorGlow,
  FloatingParticles,
  LoadingScreen,
} from './components/ui';

// Main Components
import PasswordProtection from './components/PasswordProtection';

// Section Components
import {
  Hero,
  HowWeMet,
  Timeline,
  MemoryGallery,
  CuteMessages,
  InteractiveFun,
  FutureTogether,
  FinalProposal,
} from './components/sections';

// Hooks
import { useLocalStorage } from './hooks';

/**
 * Main App Component
 * Romantic Valentine's Website for Navii
 */
function App() {
  // Loading state
  const [isLoading, setIsLoading] = useState(true);

  // Authentication state - persisted in localStorage
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(
    'navii-love-authenticated',
    false
  );

  // Main site revealed state (after authentication)
  const [showMainSite, setShowMainSite] = useState(false);

  // Handle loading complete
  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Handle successful authentication
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    // Delay to show the main site with a reveal animation
    setTimeout(() => {
      setShowMainSite(true);
    }, 500);
  };

  // If already authenticated, show main site directly after loading
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      setShowMainSite(true);
    }
  }, [isAuthenticated, isLoading]);

  return (
    <div className="relative min-h-screen bg-romantic-dark overflow-x-hidden">
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {/* Cursor Glow Effect - Desktop only */}
      <CursorGlow />

      {/* Floating Particles Background */}
      <FloatingParticles count={12} type="mixed" />

      {/* Password Protection / Quiz */}
      <AnimatePresence>
        {!isLoading && !isAuthenticated && (
          <PasswordProtection onSuccess={handleAuthSuccess} />
        )}
      </AnimatePresence>

      {/* Main Website Content */}
      <AnimatePresence>
        {showMainSite && (
          <motion.main
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {/* Background gradient overlay */}
            <div className="fixed inset-0 bg-gradient-to-b from-romantic-dark via-romantic-deeper to-romantic-dark pointer-events-none z-0" />

            {/* Hero Section */}
            <Hero />

            {/* How We Met Section */}
            <HowWeMet />

            {/* Relationship Timeline */}
            <Timeline />

            {/* Memory Gallery */}
            <MemoryGallery />

            {/* Cute Messages */}
            <CuteMessages />

            {/* Interactive Fun Section */}
            <InteractiveFun />

            {/* Future Together */}
            <FutureTogether />

            {/* Final Proposal */}
            <FinalProposal />

            {/* Footer */}
            <footer className="relative z-10 py-12 text-center">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <p className="text-2xl font-handwritten text-romantic-pink">
                  Made with all my love, for you
                </p>
                <p className="text-white/40 text-sm">
                  Happy Valentine's Day, My Butterfly 🦋
                </p>
                <motion.div
                  className="flex justify-center gap-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-2xl">💕</span>
                </motion.div>
              </motion.div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
