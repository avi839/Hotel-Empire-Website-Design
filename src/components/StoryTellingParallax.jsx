import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const StoryTellingParallax = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Phase 1: Spices
  const spiceOpacity = useTransform(scrollYProgress, [0, 0.25, 0.35], [0, 1, 0]);
  const spiceY = useTransform(scrollYProgress, [0, 0.35], [50, -100]);
  const spiceScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.2]);

  // Phase 2: Fire
  const fireOpacity = useTransform(scrollYProgress, [0.35, 0.55, 0.7], [0, 1, 0]);
  const fireScale = useTransform(scrollYProgress, [0.35, 0.7], [1.1, 1.3]);
  const fireDim = useTransform(scrollYProgress, [0.35, 0.55, 0.7], [0.1, 0.8, 0.1]); // Dim text bg slightly for readability

  // Phase 3: Dish
  const dishOpacity = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 0]);
  const dishScale = useTransform(scrollYProgress, [0.7, 1], [0.9, 1.1]);

  return (
    <section ref={ref} style={{ height: '500vh', position: 'relative', backgroundColor: '#000' }}>
      
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
        
        {/* Universal Dark overlay to ensure text is readable over intense photos */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2, pointerEvents: 'none' }} />

        {/* Phase 1: EXPLODING SPICES FULL SCREEN */}
        <motion.div style={{ position: 'absolute', inset: 0, opacity: spiceOpacity, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.img src="/spices.png" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', scale: spiceScale, y: spiceY, opacity: 0.9 }} alt="Flying Spices" />
          <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '0 2rem' }}>
            <h2 className="gold-gradient" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '1rem', letterSpacing: '0.1em', filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.9))' }}>THE SPICES</h2>
            <p style={{ color: '#fff', fontSize: 'clamp(1rem, 2.5vw, 1.8rem)', fontStyle: 'italic', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.9))' }}>
              Handpicked, sun-dried, and blended to absolute perfection. Watch our legendary flavor explode.
            </p>
          </div>
        </motion.div>

        {/* Phase 2: ROARING FIRE FULL SCREEN */}
        <motion.div style={{ position: 'absolute', inset: 0, opacity: fireOpacity, zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.img src="/fire.png" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', scale: fireScale, opacity: 0.9 }} alt="Charcoal Fire" />
          <motion.div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', opacity: fireDim, zIndex: 4 }} />
          <div style={{ position: 'relative', zIndex: 5, textAlign: 'center', padding: '0 2rem' }}>
            <h2 style={{ color: '#fff', textShadow: '0 0 30px #ff3300, 0 0 60px #ff0000', fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '1rem', letterSpacing: '0.1em' }}>THE FIRE</h2>
            <p style={{ color: '#fff', fontSize: 'clamp(1rem, 2.5vw, 1.8rem)', fontStyle: 'italic', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6, textShadow: '0 5px 15px rgba(0,0,0,1)' }}>
              Char-grilled over roaring flames. Igniting the rich, smoky flavors that highway travelers crave.
            </p>
          </div>
        </motion.div>

        {/* Phase 3: THE EPIC DISH */}
        <motion.div style={{ position: 'absolute', inset: 0, opacity: dishOpacity, zIndex: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <motion.img src="/biryani.png" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2, scale: dishScale, filter: 'blur(20px)' }} alt="" />
          <div style={{ position: 'relative', zIndex: 7, textAlign: 'center', padding: '0 2rem' }}>
            <h2 className="gold-gradient" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '1rem', letterSpacing: '0.1em', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.8))' }}>THE MASTERPIECE</h2>
            <p style={{ color: '#fff', fontSize: 'clamp(1rem, 2vw, 1.5rem)', fontStyle: 'italic', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.8))' }}>
              Culinary excellence crafted into every single bite. Ready to be devoured.
            </p>
            <motion.img src="/biryani.png" style={{ maxWidth: '600px', width: '100%', marginTop: '3rem', filter: 'drop-shadow(0 40px 50px rgba(0,0,0,0.9))', scale: dishScale }} alt="Signature Biryani" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
export default StoryTellingParallax;
