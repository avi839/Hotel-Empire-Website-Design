import React from 'react';
import { motion } from 'framer-motion';

const signatureDishes = [
  { name: 'Mutton Biryani', desc: 'Aromatic, rich, and perfectly spiced for a hearty meal.' },
  { name: 'Alfaham Chicken', desc: 'Char-grilled to perfection with our secret Middle Eastern spices.' },
  { name: 'Ghee Rice', desc: 'A timeless classic pairing perfectly with our signature kebabs.' }
];

const MenuShowcase = () => {
  return (
    <section style={{ padding: '8rem 2rem', backgroundColor: 'var(--bg-secondary)', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', marginBottom: '3rem' }}
          className="gold-gradient"
        >
          Signature Highlights
        </motion.h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {signatureDishes.map((dish, index) => (
            <motion.div 
              key={dish.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-panel"
              style={{ padding: '2.5rem 2rem', textAlign: 'left', cursor: 'pointer' }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{dish.name}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{dish.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuShowcase;
