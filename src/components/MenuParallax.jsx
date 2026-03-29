import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxDish = ({ name, desc, image, align = 'left' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  // Creates an aggressive parallax effect for the dish image so it "floats" against the scroll
  const yDish = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const opacityText = useTransform(scrollYProgress, [0.1, 0.4, 0.7], [0, 1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={ref} style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4rem', position: 'relative' }}>
      <div style={{ display: 'flex', flexDirection: align === 'left' ? 'row' : 'row-reverse', alignItems: 'center', width: '100%', maxWidth: '1200px', gap: '4rem' }}>
        
        <motion.div style={{ flex: 1, y: yDish }}>
          <img src={image} alt={name} style={{ width: '100%', maxWidth: '600px', borderRadius: '20px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', filter: 'brightness(0.9) contrast(1.1)' }} />
        </motion.div>

        <motion.div style={{ flex: 1, opacity: opacityText, y: yText }}>
          <h2 className="gold-gradient" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>{name}</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>{desc}</p>
        </motion.div>

      </div>
    </div>
  );
};

const MenuParallax = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '6rem 0', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
        <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', letterSpacing: '0.1em' }}>SIGNATURE CULINARY ART</h2>
        <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--accent-color)', margin: '1rem auto' }} />
      </div>

      <ParallaxDish 
        name="Mutton Biryani" 
        desc="Aromatic, rich, and perfectly spiced. Slow-cooked to legendary perfection, this is the dish that travelers from all over the highway stop for." 
        image="/biryani.png" 
        align="left" 
      />
      
      <ParallaxDish 
        name="Alfaham Chicken" 
        desc="Char-grilled over roaring flames with authentic Middle Eastern spices. Juicy on the inside, perfectly charred on the outside for a smoky finish." 
        image="/alfaham.png" 
        align="right" 
      />
    </section>
  );
};
export default MenuParallax;
