import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroV2 = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Window height for ember travel distance
  const [winHeight, setWinHeight] = useState(1000);
  
  // Generate random static values for glowing embers (cooking atmosphere)
  const [embers, setEmbers] = useState([]);

  useEffect(() => {
    setWinHeight(window.innerHeight);
    const newEmbers = Array.from({ length: 30 }).map(() => ({
      left: `${Math.random() * 100}%`,
      size: Math.random() * 5 + 2,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 5,
      xOffset: (Math.random() - 0.5) * 200
    }));
    setEmbers(newEmbers);
  }, []);

  return (
    <section ref={ref} style={{ height: '150vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', backgroundColor: '#000' }}>
        
        {/* Parallax Container */}
        <motion.div style={{ width: '100%', height: '100%', scale: scrollScale }}>
          {/* Infinite Breathing Zoom on the dark background image */}
          <motion.div
            animate={{ scale: [1.05, 1.12, 1.05] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: 'url(/interior.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.35) contrast(1.3)' 
            }}
          />
        </motion.div>
        
        {/* Massive dark vignette to pull focus entirely to the center */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 0%, #000 80%)', zIndex: 1, pointerEvents: 'none' }} />

        {/* Ambient Floating Fire Embers (Cooking Atmosphere Background Animation) */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
          {embers.map((ember, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: ember.left,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                backgroundColor: '#ffaa00',
                borderRadius: '50%',
                boxShadow: '0 0 10px #ff5500, 0 0 20px #ff0000',
              }}
              animate={{
                y: [0, -winHeight * 1.2],
                x: [0, ember.xOffset],
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: ember.duration,
                repeat: Infinity,
                ease: "linear",
                delay: ember.delay
              }}
            />
          ))}
        </div>

        {/* Hero Text Layer */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity,
            y: textY,
            zIndex: 2
          }}
        >
          {/* Authentic Logo Container */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '250px', height: '250px', marginBottom: '2rem' }}>
            <motion.img 
              initial={{ opacity: 0, y: -20, filter: 'drop-shadow(0 0 0px rgba(255,255,255,0))' }}
              animate={{ opacity: 1, y: 0, filter: 'drop-shadow(0 0 40px rgba(255,100,0,0.5))' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="/logo.png" 
              alt="Empire Restaurant Logo"
              style={{ width: '250px', position: 'relative', zIndex: 3, backgroundColor: '#fff', borderRadius: '50%', padding: '15px' }}
              onError={(e) => e.target.style.display = 'none'} 
            />
          </div>

          <motion.h1 
            className="gold-gradient"
            style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', fontWeight: 700, margin: 0, textAlign: 'center', letterSpacing: '0.1em', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.5 } }
            }}
          >
            {"DEVANAHALLI".split('').map((char, index) => (
              <motion.span 
                key={index} 
                style={{ display: 'inline-block' }}
                variants={{
                  hidden: { y: "150%", opacity: 0, rotateX: -90 },
                  visible: { y: "0%", opacity: 1, rotateX: 0, transition: { type: "spring", damping: 10, stiffness: 100 } }
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 1.6, ease: "easeOut" }}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: '#fff', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '1rem', textShadow: '0 5px 15px rgba(0,0,0,0.9)' }}
          >
            The Premium Late-Night Experience
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
export default HeroV2;
