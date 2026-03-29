import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  "Signature Dry & Tandoori": [
    { name: "Empire Spl Chicken Kebab", desc: "Most famous Red kebab of Bangalore! A batter fried signature dish.", prices: "₹127 (Qtr) | ₹488 (Full)", img: "/alfaham.png" },
    { name: "Alfaham Chicken", desc: "Most popular Arabian charcoal grilled chicken marinated in aromatic spices.", prices: "₹164 (Qtr) | ₹572 (Full)", img: "/alfaham.png" },
    { name: "Grilled Chicken", desc: "Best grilled chicken ever rated by Trip Advisor in 2015.", prices: "₹257 (Half) | ₹507 (Full)", img: "/alfaham.png" },
    { name: "Tandoori Chicken", desc: "Yogurt and spices marinated chicken roasted in a traditional clay pot.", prices: "₹159 (Qtr) | ₹562 (Full)", img: "/cook_pot.png" },
    { name: "Pepper Chicken Dry", desc: "Succulent pieces of chicken sautéed in black pepper and soy.", prices: "₹149 (Qtr) | ₹536 (Full)", img: "/alfaham.png" },
    { name: "Mutton Pepper Dry", desc: "Succulent pieces of mutton sautéed in black pepper and soy.", prices: "₹211 (Qtr) | ₹770 (Full)", img: "/alfaham.png" }
  ],
  "Legendary Biryanis & Rice": [
    { name: "Chicken Biryani", desc: "Succulent chicken in aromatic Basmati biryani rice.", prices: "₹207 (Half) | ₹350 (Full)", img: "/biryani.png" },
    { name: "Grilled Chicken Biryani", desc: "Aromatic biryani with grilled chicken.", prices: "₹519 (Half) | ₹1034 (Full)", img: "/biryani.png" },
    { name: "Shaadi Ki Biryani (Mutton)", desc: "Flavourful mutton biryani prepared with authentic spices.", prices: "₹445 (1 Portion)", img: "/biryani.png" },
    { name: "Bucket Biryani With Kebab", desc: "Scrumptious chicken with fragrant rice packed in a bucket.", prices: "₹1869", img: "/biryani.png" },
    { name: "Ghee Rice", desc: "Empire's signature and a must have!", prices: "₹110", img: "/biryani.png" }
  ],
  "Premium Gravies": [
    { name: "Butter Chicken", desc: "The most buttery and creamy gravy of India served Empire style.", prices: "₹159 (Qtr) | ₹318 (Half)", img: "/cook_pot.png" },
    { name: "Chicken Tikka Masala", desc: "Our signature tikka masala simmered in a rich creamy and buttery gravy.", prices: "₹170 (Qtr) | ₹339 (Half)", img: "/cook_pot.png" },
    { name: "Mutton Varaval", desc: "Founder's favourite. A grounded and roasted coconut based gravy.", prices: "₹239 (Qtr) | ₹461 (Half)", img: "/cook_pot.png" },
    { name: "Paneer Butter Masala", desc: "The Empire special buttery tomato gravy with chunks of creamy cottage cheese.", prices: "₹148 (Qtr) | ₹254 (Half)", img: "/cook_pot.png" },
    { name: "Dal Tadka", desc: "Classic yellow lentil curry with cumin and garlic.", prices: "₹99 (Qtr) | ₹186 (Half)", img: "/cook_pot.png" }
  ],
  "Breads & Thalis": [
    { name: "Coin Parota", desc: "Empires Classic Mini Parota, Highly Recommended!", prices: "₹32", img: "/dining.jpg" },
    { name: "Kerala Parota", desc: "Fluffy Kerala speciality bread.", prices: "₹40", img: "/dining.jpg" },
    { name: "Empire Special Parota", desc: "A soft puffy and layered parota.", prices: "₹53", img: "/dining.jpg" },
    { name: "Butter Naan", desc: "Soft traditional bread with butter.", prices: "₹51", img: "/dining.jpg" },
    { name: "Non-Veg Thali", desc: "Ghee Rice, Coin Parota, Kebab, Butter Chicken, Dal, Sweet & more.", prices: "₹354", img: "/alfaham.png" }
  ],
  "Desserts & Falooda": [
    { name: "Empire Special Falooda", desc: "The ultimate Royal dessert experience.", prices: "₹208", img: "/juice_counter.jpg" },
    { name: "Death By Chocolate", desc: "The ultimate indulgence for chocolate lovers.", prices: "₹186", img: "/juice_counter.jpg" },
    { name: "Gud Bud", desc: "A legendary layered ice cream dessert.", prices: "₹153", img: "/juice_counter.jpg" },
    { name: "Chocolate Sizzler Brownie", desc: "Hot sizzling brownie with ice cream.", prices: "₹269", img: "/juice_counter.jpg" },
    { name: "Tender Coconut Pudding", desc: "A tropical, creamy dessert.", prices: "₹75", img: "/juice_counter.jpg" }
  ],
  "Shakes, Boba & Juices": [
    { name: "Mango Punch Cooler", desc: "Signature mango chill.", prices: "₹87", img: "/juice_counter.jpg" },
    { name: "Arabian Dry Fruit Thickshake", desc: "Rich and creamy dry fruit blend.", prices: "₹175", img: "/juice_counter.jpg" },
    { name: "Sharjah Thickshake", desc: "A famous banana and milk regional classic.", prices: "₹109", img: "/juice_counter.jpg" },
    { name: "Chocolate Boba", desc: "Rich chocolate milk with chewy boba pearls.", prices: "₹142", img: "/juice_counter.jpg" },
    { name: "Mango Boba", desc: "Refreshing tropical mango boba.", prices: "₹142", img: "/juice_counter.jpg" }
  ]
};

const FullMenu = () => {
  const [activeCategory, setActiveCategory] = useState(Object.keys(menuData)[0]);
  const [selectedItem, setSelectedItem] = useState(null); // Triggers Lightbox

  return (
    <>
      <section style={{ backgroundColor: 'var(--bg-color)', padding: '8rem 2rem', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '0.1em' }} className="gold-gradient">THE GRAND MENU</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontStyle: 'italic', fontSize: '1.2rem', marginBottom: '2rem' }}>A journey over five decades and counting!</p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {/* Button to view the full scanned physical menu */}
              <button 
                onClick={() => setSelectedItem({ name: "The Physical Menu", desc: "The original 5-page menu scans. Crystal clear high-definition.", img: "/full_menu.png", prices: "" })}
                style={{
                  backgroundColor: 'rgba(212, 175, 55, 0.1)',
                  color: 'var(--accent-color)',
                  border: '1px solid var(--accent-color)',
                  padding: '0.8rem 2rem',
                  borderRadius: '30px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 15px rgba(212, 175, 55, 0.2)'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-color)'; e.currentTarget.style.color = '#000'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(212, 175, 55, 0.1)'; e.currentTarget.style.color = 'var(--accent-color)'; }}
              >
                📖 VIEW ORIGINAL MENU SCANS
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginBottom: '4rem' }}>
            {Object.keys(menuData).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  backgroundColor: activeCategory === category ? 'var(--accent-color)' : 'transparent',
                  color: activeCategory === category ? '#000' : 'var(--text-primary)',
                  border: `1px solid ${activeCategory === category ? 'var(--accent-color)' : 'rgba(255,255,255,0.2)'}`,
                  padding: '0.8rem 2rem',
                  borderRadius: '30px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Interactive Menu Items List */}
          <div style={{ minHeight: '600px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}
              >
                {menuData[activeCategory].map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '1.8rem 1.5rem', borderRadius: '12px', transition: 'background 0.3s' }}
                  >
                    <div style={{ flex: '1 1 300px', paddingRight: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.name}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                    <div style={{ textAlign: 'right', flex: '0 0 auto', marginTop: '0.2rem' }}>
                      <span style={{ color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1.4rem' }}>{item.prices}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Cinematic Image Modal / Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)} 
            style={{ 
              position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.95)', zIndex: 9999, 
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(10px)' 
            }}
          >
            <button 
              onClick={() => setSelectedItem(null)} 
              style={{ position: 'absolute', top: '2rem', right: '3rem', background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '4rem', cursor: 'pointer', zIndex: 10000, fontWeight: 300 }}
            >
              &times;
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, y: 50 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()} 
              style={{ maxWidth: selectedItem.name === "The Physical Menu" ? '95vw' : '800px', width: '100%', backgroundColor: '#050505', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--accent-color)', boxShadow: '0 40px 80px rgba(0,0,0,0.8)' }}
            >
              {/* Photo Area */}
              <div 
                style={{ 
                  width: '100%', 
                  height: selectedItem.name === "The Physical Menu" ? '85vh' : '450px', 
                  position: 'relative', 
                  backgroundColor: '#000', 
                  display: 'flex', 
                  flexDirection: selectedItem.name === "The Physical Menu" ? 'column' : 'row',
                  alignItems: 'center', 
                  justifyContent: selectedItem.name === "The Physical Menu" ? 'flex-start' : 'center',
                  overflowX: 'hidden',
                  overflowY: selectedItem.name === "The Physical Menu" ? 'auto' : 'hidden',
                  gap: selectedItem.name === "The Physical Menu" ? '4rem' : '0',
                  padding: selectedItem.name === "The Physical Menu" ? '3rem 1rem' : '0',
                  WebkitOverflowScrolling: 'touch'
                }}
              >
                {selectedItem.name === "The Physical Menu" ? (
                  /* Render the 5 high-res uncompressed individual pages stacked vertically for maximum clarity! */
                  [1, 2, 3, 4, 5].map((num) => (
                    <img 
                      key={num}
                      src={`/menu_page_${num}.png`} 
                      alt={`Menu Page ${num}`} 
                      style={{ 
                        width: '100%', 
                        maxWidth: '1200px', 
                        height: 'auto', 
                        objectFit: 'contain', 
                        backgroundColor: '#fff',
                        borderRadius: '10px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                      }} 
                    />
                  ))
                ) : (
                  <>
                    <span style={{ color: 'var(--text-secondary)', position: 'absolute', padding: '1rem', textAlign: 'center', fontSize: '1.1rem', lineHeight: 1.5, pointerEvents: 'none' }}>
                      Missing exact photo.<br/>Save <b>{selectedItem.img.replace('/','')}</b> in your `public` folder to display it here automatically!
                    </span>
                    <img 
                      src={selectedItem.img} 
                      alt={selectedItem.name} 
                      style={{ 
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover', 
                        position: 'relative', 
                        zIndex: 2,
                        display: 'block'
                      }} 
                      onError={(e) => e.target.style.display = 'none'} 
                    />
                  </>
                )}
              </div>
              
              {/* Dynamic instruction for vertical scroll */}
              {selectedItem.name === "The Physical Menu" && (
                <div style={{ width: '100%', backgroundColor: 'var(--accent-color)', color: '#000', padding: '1.2rem', textAlign: 'center', fontWeight: 'bold', fontSize: '1.1rem', letterSpacing: '1px' }}>
                  👇 SCROLL DOWN TO READ ALL 5 ORIGINAL HD QUARTO PAGES 👇
                </div>
              )}

              {/* Details Area */}
              {selectedItem.name !== "The Physical Menu" && (
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                  <h2 className="gold-gradient" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    {selectedItem.name}
                  </h2>
                  <p style={{ color: '#fff', fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.9 }}>
                    {selectedItem.desc}
                  </p>
                  {selectedItem.prices && (
                    <div style={{ display: 'inline-block', padding: '0.5rem 2rem', backgroundColor: 'var(--accent-color)', borderRadius: '30px', color: '#000', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      {selectedItem.prices}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default FullMenu;
