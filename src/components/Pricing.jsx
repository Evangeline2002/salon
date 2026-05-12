import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: "Classic",
      price: "$45",
      features: ["Haircut & Styling", "Wash & Condition", "Hot Towel Finish", "15% off products"]
    },
    {
      name: "Premium",
      price: "$120",
      featured: true,
      features: ["Classic Plan +", "Beard Sculpting", "Deep Cleanse Facial", "Scalp Massage", "Free Coffee/Drink"]
    },
    {
      name: "Luxury",
      price: "$250",
      features: ["Premium Plan +", "Hair Coloring", "Manicure/Pedicure", "Private VIP Suite", "Dedicated Stylist"]
    }
  ];

  return (
    <section id="pricing_veloura" style={{ padding: '100px 0', background: '#0a0a0a' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white' }}>Pricing Plans</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Choose the experience that fits your lifestyle</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              style={{
                padding: '3rem 2rem',
                borderRadius: '25px',
                background: plan.featured ? '#FF8C00' : 'rgba(255,255,255,0.05)',
                color: 'white',
                textAlign: 'center',
                position: 'relative',
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: plan.featured ? '0 20px 40px rgba(255,140,0,0.3)' : 'none'
              }}
            >
              {plan.featured && (
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'white',
                  color: '#FF8C00',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '15px',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  textTransform: 'uppercase'
                }}>
                  Best Value
                </div>
              )}
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{plan.name}</h3>
              <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '2rem' }}>
                {plan.price}<span style={{ fontSize: '1rem', fontWeight: '400', opacity: 0.7 }}>/visit</span>
              </div>
              <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '2.5rem', paddingLeft: 0 }}>
                {plan.features.map((feature, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                    <i className={`fas fa-check ${plan.featured ? 'text-white' : 'text-primary'}`} style={{ fontSize: '0.8rem' }}></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <button style={{
                width: '100%',
                padding: '1rem',
                borderRadius: '50px',
                border: plan.featured ? 'none' : '1px solid #FF8C00',
                background: plan.featured ? 'white' : 'transparent',
                color: plan.featured ? '#FF8C00' : '#FF8C00',
                fontWeight: '700',
                cursor: 'pointer'
              }}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
