import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TimelineEvent = ({ year, title, description }) => (
  <div style={{ flex: '0 0 450px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem 4rem', borderLeft: '2px solid rgba(212, 175, 55, 0.3)', backdropFilter: 'blur(5px)', borderRadius: '0 20px 20px 0', backgroundColor: 'rgba(0,0,0,0.4)' }}>
    <h3 className="gold-gradient" style={{ fontSize: '5rem', margin: '0 0 1rem 0', fontFamily: 'var(--font-heading)' }}>{year}</h3>
    <h4 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>{title}</h4>
    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: 1.6 }}>{description}</p>
  </div>
);

const LegacyTimeline = () => {
  const containerRef = useRef(null);
  
  // Track scroll progress within this specific massive 400vh tall container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate horizontal translation based on vertical scroll progress.
  // We translate the container to the left by -75% to reveal all the cards.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  // Background text scrolls slower for intense parallax
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={containerRef} style={{ position: 'relative', height: '400vh', backgroundColor: 'var(--bg-secondary)' }}>
      {/* Sticky container stays in view while scrolling through the 400vh */}
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        
        {/* The huge background text floating behind */}
        <motion.div style={{ x: bgX, position: 'absolute', top: '15%', left: '5%', pointerEvents: 'none', zIndex: 0, opacity: 0.03 }}>
          <h1 style={{ fontSize: '25vw', whiteSpace: 'nowrap', fontFamily: 'var(--font-heading)', margin: 0, color: '#fff' }}>
            SINCE 1966
          </h1>
        </motion.div>

        {/* The horizontally scrolling track */}
        <motion.div style={{ x, display: 'flex', gap: '3rem', padding: '0 15vw', zIndex: 10 }}>
          
          <div style={{ flex: '0 0 auto', width: '40vw', display: 'flex', alignItems: 'center' }}>
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', lineHeight: 1.2, color: '#fff', textTransform: 'uppercase', letterSpacing: '4px' }}>
              The Legacy of <br/><span className="gold-gradient">Empire</span>
            </h2>
          </div>

          <TimelineEvent 
            year="1966"
            title="The Beginning"
            description="Our founder, Mr. Abdul Haq, started with a small eatery in Bangalore. His passion for rich, traditional flavors laid the cornerstone for what would become an empire."
          />
          <TimelineEvent 
            year="1980s"
            title="Late Night Pioneers"
            description="Recognizing the pulse of the city, Empire became Bangalore's first legendary late-night food destination, serving hungry crowds well past midnight."
          />
          <TimelineEvent 
            year="2000s"
            title="Highway Dominance"
            description="We expanded our horizons, setting up iconic mega-outlets along major highways, ensuring travelers always had access to premium, fresh, and lightning-fast meals."
          />
          <TimelineEvent 
            year="Today"
            title="Devanahalli Flagship"
            description="A culmination of 50+ years of culinary mastery. Fast service, luxurious ambiance, and the legendary taste of Empire, perfected for the modern era."
          />

          <div style={{ flex: '0 0 10vw' }} /> {/* Padding to let the user scroll fully to the edge */}

        </motion.div>
      </div>
    </section>
  );
};

export default LegacyTimeline;
