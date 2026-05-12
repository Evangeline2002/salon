import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section id="home" style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{
            fontSize: '4.5rem',
            lineHeight: '1.1',
            marginBottom: '2rem'
          }}>
            Where Beauty <br /> Meets <span style={{ color: 'var(--primary)' }}>Confidence</span>
          </h1>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1.1rem',
            maxWidth: '500px',
            marginBottom: '2.5rem'
          }}>
            Discover luxury hair & beauty services designed to bring out your natural glow. Experience the ultimate pampering at Veloura.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button className="btn-white">Book Now</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex' }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{
                    width: '35px',
                    height: '35px',
                    borderRadius: '50%',
                    border: '2px solid var(--bg-dark)',
                    marginLeft: i === 1 ? 0 : '-10px',
                    background: '#333',
                    overflow: 'hidden'
                  }}>
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Authentic reviews from <br /> clients who trust us
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ position: 'relative' }}
        >
          <div style={{
            borderRadius: '30px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <img src={heroImg} alt="Barber at work" style={{ width: '100%', display: 'block' }} />
          </div>
          
          {/* Floating Badge */}
          <div className="glass-card" style={{
            position: 'absolute',
            bottom: '30px',
            left: '-40px',
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}>
              4.9
            </div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Top Rated Salon</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Based on 500+ reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
