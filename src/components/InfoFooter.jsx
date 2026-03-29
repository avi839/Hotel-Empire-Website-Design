import React from 'react';
import { motion } from 'framer-motion';

const InfoFooter = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-color)', padding: '6rem 2rem 3rem', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
        
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }} className="gold-gradient">Location</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Bangalore - Hyderabad Highway<br/>
            Kurubarakunte, Karnataka 562110<br/>
            Opposite Kempegowda Intl. Airport
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }} className="gold-gradient">Hours</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Monday - Sunday<br/>
            11:00 AM - 2:00 AM<br/>
            Late Night Dining Hotspot
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }} className="gold-gradient">Contact</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            080 4041 4141<br/>
            www.hotelempire.in
          </p>
        </motion.div>

      </div>
      <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} Empire Restaurant - Devanahalli. Built for demonstration.
      </div>
    </footer>
  );
};

export default InfoFooter;
