import { useState, useEffect } from 'react';

/**
 * Custom hook for typewriter animation effect
 * @param {string} text - Text to type
 * @param {number} speed - Typing speed in ms
 * @param {number} delay - Initial delay before typing starts
 * @returns {Object} - displayText, isComplete, and reset function
 */
export const useTypewriter = (text, speed = 50, delay = 0) => {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);
    setIsStarted(false);

    const startTimeout = setTimeout(() => {
      setIsStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  useEffect(() => {
    if (!isStarted) return;

    if (displayText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(text.slice(0, displayText.length + 1));
      }, speed);

      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
    }
  }, [displayText, text, speed, isStarted]);

  const reset = () => {
    setDisplayText('');
    setIsComplete(false);
    setIsStarted(true);
  };

  return { displayText, isComplete, reset };
};

export default useTypewriter;
