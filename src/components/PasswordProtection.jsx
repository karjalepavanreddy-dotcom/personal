import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Calendar, GraduationCap, Lock, Unlock, AlertCircle, ChevronDown, Check } from 'lucide-react';
import { GlassCard, FloatingParticles } from './ui';

/**
 * Romantic quiz authentication screen with amazing animations
 * User must answer correctly to enter the main site
 */
const PasswordProtection = ({ onSuccess }) => {
  const [step, setStep] = useState(1);
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [classYear, setClassYear] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [showDayDropdown, setShowDayDropdown] = useState(false);
  const [showClassDropdown, setShowClassDropdown] = useState(false);

  // Correct answers: August 10th, 12th Class
  const correctAnswers = {
    month: '08', // August
    day: '10',   // 10th
    classYear: '12', // 12th class
  };

  const months = [
    { value: '01', label: 'January', emoji: '❄️' },
    { value: '02', label: 'February', emoji: '💕' },
    { value: '03', label: 'March', emoji: '🌸' },
    { value: '04', label: 'April', emoji: '🌷' },
    { value: '05', label: 'May', emoji: '🌺' },
    { value: '06', label: 'June', emoji: '☀️' },
    { value: '07', label: 'July', emoji: '🌊' },
    { value: '08', label: 'August', emoji: '🦋' },
    { value: '09', label: 'September', emoji: '🍂' },
    { value: '10', label: 'October', emoji: '🎃' },
    { value: '11', label: 'November', emoji: '🍁' },
    { value: '12', label: 'December', emoji: '🎄' },
  ];

  const days = Array.from({ length: 31 }, (_, i) => ({
    value: String(i + 1).padStart(2, '0'),
    label: `${i + 1}${getOrdinalSuffix(i + 1)}`,
  }));

  const classYears = [
    { value: '9', label: '9th Class', emoji: '📚' },
    { value: '10', label: '10th Class', emoji: '📖' },
    { value: '11', label: '11th Class', emoji: '📝' },
    { value: '12', label: '12th Class', emoji: '🎓' },
    { value: 'college1', label: '1st Year College', emoji: '🏫' },
    { value: 'college2', label: '2nd Year College', emoji: '🎒' },
    { value: 'college3', label: '3rd Year College', emoji: '👨‍🎓' },
  ];

  function getOrdinalSuffix(n) {
    if (n > 3 && n < 21) return 'th';
    switch (n % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  }

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (month === correctAnswers.month && day === correctAnswers.day) {
      setError('');
      setStep(2);
    } else {
      setError("Hmm, that doesn't seem right, my love. Try again!");
      triggerShake();
    }
  };

  const handleStep2Submit = (e) => {
    e.preventDefault();
    if (classYear === correctAnswers.classYear) {
      setError('');
      setSuccess(true);
      // Longer delay for celebration animation
      setTimeout(() => {
        onSuccess();
      }, 5000);
    } else {
      setError("That's not quite right, butterfly. Think harder!");
      triggerShake();
    }
  };

  // Custom Dropdown Component
  const CustomDropdown = ({ value, options, onChange, isOpen, setIsOpen, placeholder, icon: Icon }) => {
    const selectedOption = options.find(o => o.value === value);

    return (
      <div className="relative">
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full px-4 py-4 rounded-2xl bg-white/5 border-2 text-left flex items-center justify-between transition-all duration-300 ${
            isOpen ? 'border-romantic-pink shadow-lg shadow-romantic-pink/20' : 'border-white/10 hover:border-white/20'
          }`}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-5 h-5 text-romantic-pink" />}
            <span className={value ? 'text-white' : 'text-white/40'}>
              {selectedOption ? (
                <span className="flex items-center gap-2">
                  <span>{selectedOption.emoji}</span>
                  <span>{selectedOption.label}</span>
                </span>
              ) : placeholder}
            </span>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 w-full mt-2 py-2 rounded-2xl bg-romantic-deeper/95 backdrop-blur-xl border border-romantic-pink/20 shadow-2xl shadow-romantic-pink/10 max-h-60 overflow-y-auto"
            >
              {options.map((option, index) => (
                <motion.button
                  key={option.value}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-3 flex items-center justify-between hover:bg-romantic-pink/10 transition-colors ${
                    value === option.value ? 'bg-romantic-pink/20' : ''
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg">{option.emoji}</span>
                    <span className="text-white">{option.label}</span>
                  </span>
                  {value === option.value && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500 }}
                    >
                      <Check className="w-5 h-5 text-romantic-pink" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-romantic-dark via-romantic-deeper to-romantic-purple" />

      {/* Floating particles */}
      <FloatingParticles count={20} type="mixed" />

      {/* Background blur shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-romantic-pink/10 blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Success Celebration */}
      <AnimatePresence>
        {success && <CelebrationAnimation />}
      </AnimatePresence>

      {/* Main Card */}
      <motion.div
        className={`relative z-10 w-full max-w-md mx-4 ${shake ? 'animate-wiggle' : ''}`}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <GlassCard className="p-8" variant="pink" glow>
          {/* Lock Icon */}
          <motion.div
            className="flex justify-center mb-6"
            animate={success ? { scale: [1, 1.2, 1], rotate: [0, 360, 360] } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {success ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Unlock className="w-12 h-12 text-green-400" />
                </motion.div>
              ) : (
                <Lock className="w-12 h-12 text-romantic-pink" />
              )}
              <motion.div
                className="absolute -inset-4 bg-romantic-pink/20 rounded-full blur-xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-3xl font-handwritten text-center mb-2 gradient-text"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {success ? 'Welcome, My Love!' : 'Prove Your Love'}
          </motion.h1>

          <motion.p
            className="text-center text-white/60 mb-8 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {success
              ? 'Opening our magical world...'
              : step === 1
              ? 'Answer these questions to enter our magical world'
              : 'One more question, my butterfly...'}
          </motion.p>

          {/* Progress Indicator */}
          {!success && (
            <div className="flex justify-center gap-3 mb-6">
              {[1, 2].map((s) => (
                <motion.div
                  key={s}
                  className={`relative w-10 h-2 rounded-full overflow-hidden ${
                    s <= step ? 'bg-romantic-pink' : 'bg-white/10'
                  }`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + s * 0.1 }}
                >
                  {s === step && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* Success State */}
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-8"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <span className="text-6xl">🦋</span>
                </motion.div>
                <motion.p
                  className="mt-4 text-xl text-romantic-blush font-handwritten"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  I knew it was you, Navii!
                </motion.p>
                <motion.div
                  className="flex gap-2 mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {['💕', '✨', '🎉', '✨', '💕'].map((emoji, i) => (
                    <motion.span
                      key={i}
                      className="text-2xl"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <>
                {/* Step 1: Date Question */}
                {step === 1 && (
                  <motion.form
                    key="step1"
                    onSubmit={handleStep1Submit}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <motion.div
                      className="flex items-center gap-2 mb-4 justify-center"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Calendar className="w-5 h-5 text-romantic-pink" />
                      <span className="text-white/80 text-sm font-medium">
                        What's our anniversary date?
                      </span>
                    </motion.div>

                    <CustomDropdown
                      value={month}
                      options={months}
                      onChange={setMonth}
                      isOpen={showMonthDropdown}
                      setIsOpen={setShowMonthDropdown}
                      placeholder="Select Month"
                      icon={null}
                    />

                    <CustomDropdown
                      value={day}
                      options={days}
                      onChange={setDay}
                      isOpen={showDayDropdown}
                      setIsOpen={setShowDayDropdown}
                      placeholder="Select Day"
                      icon={null}
                    />

                    <motion.button
                      type="submit"
                      className="w-full btn-romantic mt-6 relative overflow-hidden group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={!month || !day}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Next Question
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-romantic-glow to-romantic-heart opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </motion.button>
                  </motion.form>
                )}

                {/* Step 2: Class Year Question */}
                {step === 2 && (
                  <motion.form
                    key="step2"
                    onSubmit={handleStep2Submit}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <motion.div
                      className="flex items-center gap-2 mb-4 justify-center"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <GraduationCap className="w-5 h-5 text-romantic-pink" />
                      <span className="text-white/80 text-sm font-medium">
                        Which class did our love story begin?
                      </span>
                    </motion.div>

                    <CustomDropdown
                      value={classYear}
                      options={classYears}
                      onChange={setClassYear}
                      isOpen={showClassDropdown}
                      setIsOpen={setShowClassDropdown}
                      placeholder="Select Class/Year"
                      icon={null}
                    />

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        ← Back
                      </motion.button>
                      <motion.button
                        type="submit"
                        className="flex-1 btn-romantic relative overflow-hidden group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={!classYear}
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <Heart className="w-4 h-4" />
                          Enter
                        </span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </>
            )}
          </AnimatePresence>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="flex items-center gap-2 mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                </motion.div>
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hint */}
          {!success && (
            <motion.p
              className="text-center text-xs text-white/30 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Hint: Think about our special day together 🦋
            </motion.p>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
};

// Celebration Animation Component - Balloons, Crackers, Love Bombs!
const CelebrationAnimation = () => {
  // Confetti particles
  const confettiColors = ['#e879f9', '#f0abfc', '#ff6b9d', '#ff4d6d', '#c026d3', '#fbbf24', '#34d399', '#60a5fa'];
  const confettiCount = 100;

  // Balloons
  const balloonColors = ['#ff6b9d', '#e879f9', '#f0abfc', '#ff4d6d', '#c026d3'];
  const balloonCount = 15;

  // Firework/Cracker particles
  const fireworkCount = 50;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {/* Love Bomb Explosion */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 3, 5], opacity: [1, 0.8, 0] }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <div className="w-40 h-40 rounded-full bg-gradient-to-r from-romantic-pink via-romantic-heart to-romantic-glow blur-xl" />
      </motion.div>

      {/* Multiple Heart Explosions */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`heart-explosion-${i}`}
          className="absolute"
          style={{
            top: '50%',
            left: '50%',
          }}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1.5, 0],
            x: Math.cos((i * Math.PI * 2) / 8) * 200,
            y: Math.sin((i * Math.PI * 2) / 8) * 200,
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 1.5, delay: 0.2 + i * 0.1 }}
        >
          <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink" />
        </motion.div>
      ))}

      {/* Confetti Rain */}
      {[...Array(confettiCount)].map((_, i) => (
        <motion.div
          key={`confetti-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: confettiColors[i % confettiColors.length],
            width: Math.random() * 10 + 5,
            height: Math.random() * 10 + 5,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
          initial={{ top: '-10%', rotate: 0, opacity: 1 }}
          animate={{
            top: '110%',
            rotate: [0, 360, 720, 1080],
            x: [0, Math.random() * 200 - 100, Math.random() * 200 - 100],
            opacity: [1, 1, 0.5],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 1,
            ease: 'easeIn',
          }}
        />
      ))}

      {/* Balloons Rising */}
      {[...Array(balloonCount)].map((_, i) => (
        <motion.div
          key={`balloon-${i}`}
          className="absolute"
          style={{
            left: `${5 + (i / balloonCount) * 90}%`,
            bottom: '-20%',
          }}
          initial={{ y: 0, rotate: 0 }}
          animate={{
            y: '-150vh',
            rotate: [-10, 10, -10],
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            delay: 0.5 + i * 0.2,
            ease: 'easeOut',
            rotate: { duration: 2, repeat: Infinity },
            x: { duration: 3, repeat: Infinity },
          }}
        >
          <div
            className="relative"
            style={{
              width: 40 + Math.random() * 20,
              height: 50 + Math.random() * 20,
            }}
          >
            {/* Balloon body */}
            <div
              className="rounded-full"
              style={{
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle at 30% 30%, ${balloonColors[i % balloonColors.length]}dd, ${balloonColors[i % balloonColors.length]})`,
                boxShadow: `inset -5px -5px 15px rgba(0,0,0,0.2), 0 0 20px ${balloonColors[i % balloonColors.length]}40`,
              }}
            />
            {/* Balloon knot */}
            <div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ backgroundColor: balloonColors[i % balloonColors.length] }}
            />
            {/* Balloon string */}
            <div
              className="absolute -bottom-10 left-1/2 w-px h-10 bg-white/30"
              style={{ transform: 'translateX(-50%)' }}
            />
          </div>
        </motion.div>
      ))}

      {/* Firework Sparkles */}
      {[...Array(fireworkCount)].map((_, i) => {
        const angle = (i / fireworkCount) * Math.PI * 2;
        const distance = 100 + Math.random() * 150;
        const startX = Math.random() * 100;
        const startY = Math.random() * 50 + 20;

        return (
          <motion.div
            key={`firework-${i}`}
            className="absolute"
            style={{
              left: `${startX}%`,
              top: `${startY}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
            }}
            transition={{
              duration: 1.5,
              delay: 0.8 + Math.random() * 0.5,
              ease: 'easeOut',
            }}
          >
            <Sparkles
              className="w-4 h-4"
              style={{ color: confettiColors[i % confettiColors.length] }}
            />
          </motion.div>
        );
      })}

      {/* Big Hearts Floating Up */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`big-heart-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 9}%`,
            bottom: '0%',
          }}
          initial={{ y: 0, scale: 0, opacity: 0 }}
          animate={{
            y: '-120vh',
            scale: [0, 1, 0.8],
            opacity: [0, 1, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 5,
            delay: 1 + i * 0.3,
            ease: 'easeOut',
          }}
        >
          <Heart
            className="fill-romantic-pink text-romantic-pink"
            style={{ width: 30 + Math.random() * 30, height: 30 + Math.random() * 30 }}
          />
        </motion.div>
      ))}

      {/* Sparkle Bursts */}
      {[0, 1, 2, 3].map((burstIndex) => (
        <motion.div
          key={`burst-${burstIndex}`}
          className="absolute"
          style={{
            left: `${20 + burstIndex * 20}%`,
            top: `${20 + (burstIndex % 2) * 40}%`,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 0] }}
          transition={{ duration: 0.8, delay: 0.5 + burstIndex * 0.3 }}
        >
          <div className="relative w-20 h-20">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-yellow-400"
                initial={{ x: 0, y: 0 }}
                animate={{
                  x: Math.cos((i * Math.PI * 2) / 8) * 40,
                  y: Math.sin((i * Math.PI * 2) / 8) * 40,
                  opacity: [1, 0],
                }}
                transition={{ duration: 0.6, delay: 0.5 + burstIndex * 0.3 }}
              />
            ))}
          </div>
        </motion.div>
      ))}

      {/* Love Text Animation */}
      <motion.div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <span className="text-5xl md:text-7xl font-handwritten text-romantic-pink drop-shadow-2xl">
          I Love You!
        </span>
      </motion.div>
    </div>
  );
};

export default PasswordProtection;
