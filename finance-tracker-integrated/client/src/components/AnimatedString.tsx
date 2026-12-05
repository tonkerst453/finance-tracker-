import React, { useEffect, useState } from 'react';

interface AnimatedStringProps {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
  staggerDelay?: number;
}

export default function AnimatedString({
  text,
  duration = 1.2,
  delay = 0,
  className = '',
  staggerDelay = 0.05,
}: AnimatedStringProps) {
  const [displayedChars, setDisplayedChars] = useState(0);

  useEffect(() => {
    // Start animation after initial delay
    const startTimer = setTimeout(() => {
      let currentChar = 0;
      const interval = setInterval(() => {
        currentChar++;
        setDisplayedChars(currentChar);
        if (currentChar >= text.length) {
          clearInterval(interval);
        }
      }, (duration * 1000) / text.length);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(startTimer);
  }, [text, duration, delay]);

  return (
    <span className={className}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          style={{
            opacity: i < displayedChars ? 1 : 0,
            transition: `opacity 0.1s ease-out`,
            display: 'inline-block',
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
