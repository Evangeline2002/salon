import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
  const stats = [
    { label: 'Happy Clients', value: '200+' },
    { label: 'Experts', value: '16' },
    { label: 'Services Done', value: '15k+' },
    { label: 'Years Experience', value: '12+' },
  ];

  return (
    <section id="about" style={{ background: '#0f0f0f' }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '4rem'
        }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>More Than a Salon,<br />An Experience</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '450px', marginBottom: '2rem' }}>
              At Veloura, we believe beauty is more than just a look—it's a feeling. Our mission is to create a space where you can relax and rediscover your best self.
            </p>
            <button className="btn-primary">Read More</button>
          </div>
          
          <div style={{ 
            flex: 1.5,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem'
          }}>
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                style={{
                  padding: '2rem',
                  borderLeft: '2px solid var(--primary)',
                  background: 'rgba(255,255,255,0.02)'
                }}
              >
                <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  {stat.value}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
