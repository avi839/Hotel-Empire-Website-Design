import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ title, desc, delay, isPrimary }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className="glass-panel"
    style={{
      padding: '3rem 2rem',
      textAlign: 'center',
      border: isPrimary ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.05)',
      cursor: 'pointer'
    }}
    whileHover={{ y: -10, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderColor: 'var(--accent-color)' }}
  >
    <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: isPrimary ? 'var(--accent-color)' : 'var(--text-primary)', transition: 'color 0.3s' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
  </motion.div>
);

const ServicesV2 = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-color)', padding: '8rem 2rem', zIndex: 10, position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', letterSpacing: '0.1em' }} className="gold-gradient">EXPERIENCE EMPIRE</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <ServiceCard title="Dine-In" desc="Enjoy our luxurious, family-friendly late-night atmosphere." delay={0} isPrimary={true} />
          <ServiceCard title="Takeaway" desc="Fast and securely packed for your highway journey." delay={0.2} />
          <ServiceCard title="Swiggy & Zomato" desc="Order your favorites right to your door with our premium delivery partners." delay={0.4} />
        </div>
      </div>
    </section>
  );
};
export default ServicesV2;
