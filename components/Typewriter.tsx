'use client';

import { useEffect, useState } from 'react';

export default function Typewriter() {
  const words = ['Fantastic', 'Beautiful', 'Amazing', 'Incredible', 'Stunning'];
  const colors = ['text-pink-500', 'text-blue-400', 'text-purple-400', 'text-green-400', 'text-yellow-400'];
  
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [currentColor, setCurrentColor] = useState(colors[0]);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100; // Faster when deleting
    const word = words[currentWordIndex];
    
    const timeout = setTimeout(() => {
      if (isDeleting) {
        // Deleting characters
        if (currentCharIndex > 0) {
          setDisplayText(word.substring(0, currentCharIndex - 1));
          setCurrentCharIndex(currentCharIndex - 1);
        } else {
          // Move to next word
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setCurrentColor(colors[(currentWordIndex + 1) % colors.length]);
        }
      } else {
        // Typing characters
        if (currentCharIndex < word.length) {
          setDisplayText(word.substring(0, currentCharIndex + 1));
          setCurrentCharIndex(currentCharIndex + 1);
        } else {
          // Start deleting after a delay
          setTimeout(() => {
            setIsDeleting(true);
          }, 1500);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [currentCharIndex, currentWordIndex, isDeleting]);

  return <span className={`${currentColor} font-bold`}>{displayText}</span>;
}
