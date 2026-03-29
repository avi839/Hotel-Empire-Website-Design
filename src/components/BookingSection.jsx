import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, User, Phone } from 'lucide-react';

const BookingSection = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '8rem 2rem', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.1em' }} className="gold-gradient">RESERVE A TABLE</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontStyle: 'italic', fontSize: '1.2rem' }}>Experience the legendary taste with guaranteed seating.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel"
          style={{ padding: '3rem', borderRadius: '20px', border: '1px solid rgba(212, 175, 55, 0.2)' }}
        >
          {/* using standard CSS grid to prevent mobile layout breaking, adjusting column count in media query normally, but handled with inline style below */}
          <form 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }} 
            onSubmit={(e) => e.preventDefault()}
          >
            
            {/* Name Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: '1 / -1' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} /> Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', 
                  padding: '1rem', borderRadius: '8px', fontSize: '1rem', outline: 'none', transition: 'border-color 0.3s', fontFamily: 'var(--font-body)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Phone Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: '1 / -1' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={16} /> Phone Number</label>
              <input 
                type="tel" 
                placeholder="+91 98765 43210" 
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', 
                  padding: '1rem', borderRadius: '8px', fontSize: '1rem', outline: 'none', transition: 'border-color 0.3s', fontFamily: 'var(--font-body)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Date Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> Date</label>
              <input 
                type="date" 
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', 
                  padding: '0.8rem', borderRadius: '5px', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.3s', colorScheme: 'dark', fontFamily: 'var(--font-body)',
                  cursor: 'pointer', zoom: 1.5, width: '66.6%', boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Time Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> Time</label>
              <input 
                type="time" 
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', 
                  padding: '0.8rem', borderRadius: '5px', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.3s', colorScheme: 'dark', fontFamily: 'var(--font-body)',
                  cursor: 'pointer', zoom: 1.5, width: '66.6%', boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Guests Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: '1 / -1' }}>
              <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={16} /> Number of Guests</label>
              <select 
                style={{ 
                  backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', 
                  padding: '0.8rem', borderRadius: '5px', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.3s', fontFamily: 'var(--font-body)', cursor: 'pointer',
                  zoom: 1.5, width: '66.6%', boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                  <option key={num} value={num} style={{ backgroundColor: '#111' }}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div style={{ gridColumn: '1 / -1', marginTop: '1.5rem' }}>
              <motion.button 
                whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                style={{ 
                  width: '100%', padding: '1.2rem', backgroundColor: 'var(--accent-color)', color: '#000', 
                  border: 'none', borderRadius: '8px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer',
                  textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--font-heading)'
                }}
              >
                Confirm Reservation
              </motion.button>
            </div>

          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
