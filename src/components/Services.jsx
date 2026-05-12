import React from 'react';
import { motion } from 'framer-motion';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';

const Services = () => {
  const services = [
    {
      title: 'Hair Care & Styling',
      price: 'From $45',
      image: service1,
      items: ['Haircut & Blowdry', 'Hair Coloring', 'Styling & Updos']
    },
    {
      title: 'Skincare & Facial',
      price: 'From $70',
      image: service2,
      items: ['Deep Cleansing', 'Anti-aging Facial', 'Hydrating Treatment']
    },
    {
      title: 'Beard & Grooming',
      price: 'From $30',
      image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop',
      items: ['Classic Shave', 'Beard Trimming', 'Hot Towel Treatment']
    }
  ];

  return (
    <section id="services">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Signature Services</h2>
          <p style={{ color: 'var(--text-muted)' }}>Premium treatments tailored to your unique style</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem'
        }}>
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="glass-card"
              style={{ overflow: 'hidden' }}
            >
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.4rem' }}>{service.title}</h3>
                  <span style={{ color: 'var(--primary)', fontWeight: '700' }}>{service.price}</span>
                </div>
                <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  {service.items.map((item, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="btn-white" style={{ width: '100%', padding: '0.8rem' }}>Learn More</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
