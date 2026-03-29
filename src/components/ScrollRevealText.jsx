import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Word = ({ children, progress, range }) => {
  // Interpolates between 0.1 (faded out) to 1 (fully painted) dynamically via scroll progress
  const opacity = useTransform(progress, range, [0.1, 1]);
  
  return (
    <span style={{ position: 'relative', display: 'inline-block', marginRight: '0.25em', marginTop: '0.25em' }}>
      {/* Background shadow text (faded state) */}
      <span style={{ position: 'absolute', opacity: 0.1, color: '#fff' }}>{children}</span>
      {/* Foreground painted text (gold state) */}
      <motion.span style={{ opacity, color: 'var(--accent-color)' }}>{children}</motion.span>
    </span>
  );
};

const ScrollRevealText = ({ text }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 85%", "end 30%"] // Triggers vividly as it enters the viewport
  });

  const words = text.split(" ");

  return (
    <section 
      ref={container} 
      style={{ 
        backgroundColor: '#000', 
        padding: '12rem 2rem', 
        display: 'flex', 
        justifyContent: 'center', 
        position: 'relative', 
        zIndex: 10 
      }}
    >
      <p style={{ 
        fontSize: 'clamp(2rem, 5vw, 4rem)', 
        lineHeight: 1.25, 
        fontFamily: 'var(--font-heading)', 
        fontWeight: 700, 
        maxWidth: '1200px', 
        textAlign: 'center', 
        margin: 0,
        letterSpacing: '0.05em'
      }}>
        {words.map((word, i) => {
          // Calculate the range for each specific word so they light up sequentially
          const start = i / words.length;
          const end = start + (1 / words.length);
          return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>
        })}
      </p>
    </section>
  );
};

export default ScrollRevealText;
