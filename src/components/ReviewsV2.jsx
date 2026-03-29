import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reviews = [
  { text: "Absolute lifesaver on the highway. The ghee rice and kebabs at 1 AM hit differently!", author: "Rahul M." },
  { text: "Best Alfaham in Devanahalli. The ambiance is great even during rush hours.", author: "Sneha K." },
  { text: "Fast service, ample parking, and delicious food. 5/5 stars on Google Reviews.", author: "Arjun V." }
];

const ReviewsV2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section style={{ backgroundColor: 'var(--bg-color)', padding: '8rem 2rem', overflow: 'hidden', position: 'relative', zIndex: 10 }}>
      {/* Slightly deeper dark background for alternating pattern */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#050505', zIndex: -1 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '4rem', letterSpacing: '0.1em' }} className="gold-gradient">GUEST EXPERIENCES</h2>
        
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {reviews.map((rev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="glass-panel"
              style={{ flex: '1 1 300px', maxWidth: '400px', padding: '2.5rem 2rem', textAlign: 'left', position: 'relative' }}
              whileHover={{ y: -10, borderColor: 'var(--accent-color)' }}
            >
              <div style={{ color: '#d4af37', marginBottom: '1.5rem', fontSize: '1.5rem', letterSpacing: '2px', filter: 'drop-shadow(0 0 8px rgba(212, 175, 55, 0.4))' }}>★★★★★</div>
              <p style={{ color: 'var(--text-primary)', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.7 }}>"{rev.text}"</p>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>- {rev.author}</h4>
            </motion.div>
          ))}
        </div>

        {/* Add Review Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }}
          style={{ marginTop: '5rem' }}
        >
          <button 
            onClick={() => setIsModalOpen(true)}
            style={{ 
              padding: '1rem 3rem', backgroundColor: 'transparent', color: 'var(--accent-color)', 
              border: '2px solid var(--accent-color)', borderRadius: '30px', fontSize: '1.1rem', fontWeight: 600, 
              cursor: 'pointer', transition: 'all 0.3s ease', textTransform: 'uppercase', letterSpacing: '2px'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-color)'; e.currentTarget.style.color = '#000'; e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Leave a Review
          </button>
        </motion.div>
      </div>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(10px)' }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}
              className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '3rem 2rem', position: 'relative', border: '1px solid var(--accent-color)' }}
            >
              <button 
                onClick={() => setIsModalOpen(false)} 
                style={{ position: 'absolute', top: '1rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '2rem', cursor: 'pointer' }}
              >
                ×
              </button>
              <h3 className="gold-gradient" style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Rate Your Visit</h3>
              
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for your review! It has been submitted for moderation."); setIsModalOpen(false); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <input type="text" placeholder="Your Name" required style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '1rem', fontFamily: 'var(--font-body)' }} />
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                  {[1,2,3,4,5].map(star => <span key={star} style={{ fontSize: '2rem', color: '#d4af37', cursor: 'pointer' }}>★</span>)}
                </div>
                <textarea placeholder="Tell us about the late-night Biryani..." required rows={4} style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '1rem', resize: 'none', fontFamily: 'var(--font-body)' }}></textarea>
                <button type="submit" style={{ padding: '1rem', backgroundColor: 'var(--accent-color)', color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Submit Experience
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
export default ReviewsV2;
