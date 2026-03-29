import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AdvancedStoryTelling = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // --- TEXT OPACITIES ---
  const text1Op = useTransform(scrollYProgress, [0.0, 0.1, 0.25, 0.35], [0, 1, 1, 0]); // "The Spices"
  const text2Op = useTransform(scrollYProgress, [0.35, 0.45, 0.6, 0.7], [0, 1, 1, 0]); // "The Craft"
  const text3Op = useTransform(scrollYProgress, [0.7, 0.8, 1.0, 1.0], [0, 1, 1, 1]); // "The Masterpiece"

  // --- SPICES GLOBAL OPACITY & SCALE ---
  const spiceOpacity = useTransform(scrollYProgress, [0, 0.1, 0.35, 0.45], [0, 1, 1, 0]);
  const spiceScale = useTransform(scrollYProgress, [0.2, 0.45], [1, 0.1]);

  // ==== PRIMARY SPICES (In-focus Midground) ====
  const aniseX = useTransform(scrollYProgress, [0, 0.35], ["-40vw", "0vw"]);
  const aniseY = useTransform(scrollYProgress, [0, 0.35], ["-40vh", "0vh"]);
  const aniseRotate = useTransform(scrollYProgress, [0, 0.35], [-180, 0]);

  const chiliX = useTransform(scrollYProgress, [0, 0.35], ["40vw", "0vw"]);
  const chiliY = useTransform(scrollYProgress, [0, 0.35], ["-30vh", "0vh"]);
  const chiliRotate = useTransform(scrollYProgress, [0, 0.35], [90, -45]);

  const cardX = useTransform(scrollYProgress, [0, 0.35], ["-30vw", "0vw"]);
  const cardY = useTransform(scrollYProgress, [0, 0.35], ["30vh", "0vh"]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.35], [-90, 45]);

  // ==== SECONDARY SPICES (Smaller, Background Blur) ====
  const anise2X = useTransform(scrollYProgress, [0, 0.35], ["45vw", "0vw"]);
  const anise2Y = useTransform(scrollYProgress, [0, 0.35], ["40vh", "0vh"]);
  const anise2Rotate = useTransform(scrollYProgress, [0, 0.35], [180, 45]);
  
  const chili2X = useTransform(scrollYProgress, [0, 0.35], ["-50vw", "0vw"]);
  const chili2Y = useTransform(scrollYProgress, [0, 0.35], ["10vh", "0vh"]);
  const chili2Rotate = useTransform(scrollYProgress, [0, 0.35], [-290, -15]);

  const card2X = useTransform(scrollYProgress, [0, 0.35], ["15vw", "0vw"]);
  const card2Y = useTransform(scrollYProgress, [0, 0.35], ["-50vh", "0vh"]);
  const card2Rotate = useTransform(scrollYProgress, [0, 0.35], [45, 180]);

  // ==== TERTIARY SPICES (Massive, Heavy Foreground Blur flying past camera!) ====
  const card3X = useTransform(scrollYProgress, [0, 0.35], ["60vw", "0vw"]);
  const card3Y = useTransform(scrollYProgress, [0, 0.35], ["15vh", "0vh"]);
  const card3Rotate = useTransform(scrollYProgress, [0, 0.35], [-120, 20]);

  const anise3X = useTransform(scrollYProgress, [0, 0.35], ["-20vw", "0vw"]);
  const anise3Y = useTransform(scrollYProgress, [0, 0.35], ["-60vh", "0vh"]);
  const anise3Rotate = useTransform(scrollYProgress, [0, 0.35], [90, -190]);

  const chili3X = useTransform(scrollYProgress, [0, 0.35], ["-10vw", "0vw"]);
  const chili3Y = useTransform(scrollYProgress, [0, 0.35], ["60vh", "0vh"]);
  const chili3Rotate = useTransform(scrollYProgress, [0, 0.35], [0, -180]);


  // --- NEW COOKING VESSEL ---
  const potOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.65, 0.75], [0, 1, 1, 0]);
  const potScale = useTransform(scrollYProgress, [0.3, 0.45, 0.75], [1, 1.05, 1.15]);

  // --- BIRYANI MASTERPIECE ---
  const biryaniOpacity = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 1]);
  const biryaniScale = useTransform(scrollYProgress, [0.7, 1], [0.8, 1.1]);

  return (
    <section ref={ref} style={{ height: '700vh', position: 'relative', backgroundColor: '#000' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
        
        {/* TEXT 1: SPICES */}
        <motion.div style={{ position: 'absolute', opacity: text1Op, zIndex: 10, textAlign: 'center', pointerEvents: 'none', top: '15%' }}>
          <h2 className="gold-gradient" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', letterSpacing: '0.1em' }}>THE SPICES</h2>
          <p style={{ color: '#fff', fontSize: '1.5rem', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', filter: 'drop-shadow(0 5px 10px #000)' }}>Handpicked & blended to absolute perfection.</p>
        </motion.div>

        {/* TEXT 2: THE CRAFT */}
        <motion.div style={{ position: 'absolute', opacity: text2Op, zIndex: 10, textAlign: 'center', pointerEvents: 'none', bottom: '10%' }}>
          <h2 style={{ color: '#ff4d00', textShadow: '0 0 30px #ff0000', fontSize: 'clamp(3rem, 6vw, 6rem)', letterSpacing: '0.1em' }}>THE CRAFT</h2>
          <p style={{ color: '#fff', fontSize: '1.5rem', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', textShadow: '0 5px 10px #000' }}>Igniting rich, smoky flavors over roaring flames.</p>
        </motion.div>

        {/* TEXT 3: MASTERPIECE */}
        <motion.div style={{ position: 'absolute', opacity: text3Op, zIndex: 10, textAlign: 'center', pointerEvents: 'none', bottom: '15%' }}>
          <h2 className="gold-gradient" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', letterSpacing: '0.1em', filter: 'drop-shadow(0 10px 20px #000)' }}>THE MASTERPIECE</h2>
          <p style={{ color: '#fff', fontSize: '1.5rem', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', filter: 'drop-shadow(0 5px 10px #000)' }}>The signature taste of Empire. Ready to be devoured.</p>
        </motion.div>


        {/* ================= IMAGES ================= */}
        
        {/* 1. SECONDARY SPICES (Background, blurred to fake distance) */}
        <motion.img src="/spice_anise.png" style={{ position: 'absolute', width: '180px', x: anise2X, y: anise2Y, rotate: anise2Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 3, filter: 'blur(4px)' }} alt="" />
        <motion.img src="/spice_chili.png" style={{ position: 'absolute', width: '150px', x: chili2X, y: chili2Y, rotate: chili2Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 3, filter: 'blur(3px)' }} alt="" />
        <motion.img src="/spice_cardamom.png" style={{ position: 'absolute', width: '120px', x: card2X, y: card2Y, rotate: card2Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 3, filter: 'blur(5px)' }} alt="" />

        {/* 2. PRIMARY SPICES (In sharp focus) */}
        <motion.img src="/spice_anise.png" style={{ position: 'absolute', width: '350px', x: aniseX, y: aniseY, rotate: aniseRotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 4 }} alt="" />
        <motion.img src="/spice_chili.png" style={{ position: 'absolute', width: '300px', x: chiliX, y: chiliY, rotate: chiliRotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 4 }} alt="" />
        <motion.img src="/spice_cardamom.png" style={{ position: 'absolute', width: '250px', x: cardX, y: cardY, rotate: cardRotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 4 }} alt="" />

        {/* 3. TERTIARY SPICES (Huge, heavily blurred foreground spices flying past the camera) */}
        <motion.img src="/spice_cardamom.png" style={{ position: 'absolute', width: '600px', x: card3X, y: card3Y, rotate: card3Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 7, filter: 'blur(12px)' }} alt="" />
        <motion.img src="/spice_anise.png" style={{ position: 'absolute', width: '800px', x: anise3X, y: anise3Y, rotate: anise3Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 7, filter: 'blur(15px)' }} alt="" />
        <motion.img src="/spice_chili.png" style={{ position: 'absolute', width: '550px', x: chili3X, y: chili3Y, rotate: chili3Rotate, scale: spiceScale, opacity: spiceOpacity, mixBlendMode: 'screen', zIndex: 7, filter: 'blur(10px)' }} alt="" />

        {/* USER'S COOKING VESSEL */}
        <motion.div style={{ position: 'absolute', inset: 0, opacity: potOpacity, zIndex: 3 }}>
          <motion.img src="/cook_pot.png" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', scale: potScale }} alt="" />
          {/* Subtle vignette from bottom so 'THE CRAFT' text is readable */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)' }} />
        </motion.div>

        {/* BIRYANI */}
        <motion.img src="/biryani.png" style={{ position: 'absolute', width: '650px', scale: biryaniScale, opacity: biryaniOpacity, zIndex: 5, filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.9))' }} alt="" />

      </div>
    </section>
  );
};
export default AdvancedStoryTelling;
