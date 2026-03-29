import React from 'react';
import { motion } from 'framer-motion';

const signatureDishes = [
  {
    name: "MUTTON BIRYANI",
    desc: "Aromatic, rich, and perfectly spiced. Slow-cooked to legendary perfection, this is the dish that travelers from all over the highway stop for.",
    img: "/biryani.png"
  },
  {
    name: "ALFAHAM CHICKEN",
    desc: "Our most popular Arabian charcoal-grilled chicken, marinated in a secret blend of aromatic spices and slow-roasted over burning embers to absolute perfection.",
    img: "/alfaham.png"
  },
  {
    name: "EMPIRE SPECIAL",
    desc: "A legendary slow-cooked gravy experience serving the most buttery and creamy flavors of India right out of our traditional handi.",
    img: "/cook_pot.png"
  }
];

const SignatureArt = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-color)', padding: '6rem 2rem', position: 'relative', overflow: 'hidden', zIndex: 10 }}>
      {/* Subtle Background Glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '1.5rem', fontWeight: 600 }}>
            SIGNATURE <span style={{ color: '#666' }}>CULINARY ART</span>
          </h2>
          <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent-color)', margin: '0 auto', boxShadow: '0 0 10px var(--accent-color)' }} />
        </div>

        {/* Dishes Loop */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          {signatureDishes.map((dish, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx} 
                className="signature-row"
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse', 
                  alignItems: 'center', 
                  gap: '5rem',
                  flexWrap: 'wrap' // Stacks automatically on mobile
                }}
              >
                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
                >
                  <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.8)', position: 'relative', width: '100%', maxWidth: '500px', aspectRatio: '1/1', backgroundColor: '#050505' }}>
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      src={dish.img} 
                      alt={dish.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      onError={(e) => e.target.style.display = 'none'}
                    />
                    {/* Inner shadow to blend image edges into black smoothly */}
                    <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)', pointerEvents: 'none' }} />
                  </div>
                </motion.div>

                {/* Text Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  style={{ flex: '1 1 400px', padding: '1rem' }}
                >
                  <h3 className="gold-gradient" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', lineHeight: '1.1', textTransform: 'uppercase', marginBottom: '2rem', textShadow: '0 0 40px rgba(212,175,55,0.4)', letterSpacing: '2px', fontWeight: 'bold' }}>
                    {dish.name.split(' ').map((word, i) => <React.Fragment key={i}>{word}<br/></React.Fragment>)}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '450px' }}>
                    {dish.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default SignatureArt;
