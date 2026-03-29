import React from 'react';
import { motion } from 'framer-motion';

const AboutV2 = () => {
  const images = [
    '/gallery_1.png',
    '/gallery_2.png',
    '/gallery_3.png',
    '/gallery_4.png',
    '/gallery_5.png',
  ];

  return (
    <section style={{ backgroundColor: 'var(--bg-color)', padding: '10rem 2rem', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: 'var(--accent-color)', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '4rem' }}
        >
          "From late-night cravings to premium family feasts, Empire Devanahalli has been the iconic destination on the Bangalore-Hyderabad highway. Experience the perfect blend of tradition, speed, and unforgettable flavor."
        </motion.p>

        {/* Dynamic 5-Image Gallery using the user's uploaded restaurant photos */}
        <div style={{ 
          display: 'flex', 
          gap: '2rem', 
          marginTop: '4rem', 
          alignItems: 'flex-start', 
          overflowX: 'auto', 
          paddingBottom: '2rem', 
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none', /* Hide scrollbar for clean look */
        }}>
          
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              whileInView={{ opacity: 1, scale: 1, y: 0 }} 
              viewport={{ once: true, margin: "50px" }} 
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{ 
                flex: '0 0 auto',
                width: 'min(90vw, 550px)', /* Massive width for maximum clarity */
                height: 'auto',
                borderRadius: '20px', 
                overflow: 'hidden', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
                border: '1px solid rgba(212, 175, 55, 0.2)', /* Golden accent border */
                position: 'relative', 
                backgroundColor: '#fff', /* White background so text pops if it's a menu */
                scrollSnapAlign: 'center'
              }}
              whileHover={{ y: -10, boxShadow: '0 30px 60px rgba(0,0,0,0.8)' }}
            >
              <img 
                src={src} 
                alt="Empire Highlights" 
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  display: 'block', 
                  objectFit: 'contain', 
                  position: 'relative', 
                  zIndex: 2 
                }} 
                onError={(e) => e.target.style.display = 'none'} 
              />
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};
export default AboutV2;
