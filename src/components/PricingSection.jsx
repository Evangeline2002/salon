import React from 'react';
import haircut from '../assets/haircut.jpg';
import haircolor from '../assets/haircolor.jpg';
import hairwash from '../assets/hairwash.jpg';

const PricingItem = ({ title, price, description, image }) => (
  <div className="pricing_item d-flex align-items-center mb-4 p-3 rounded-4 transition-all hover-bg-light" style={{ border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
    <div className="pricing_thumb me-4">
      <img src={image} className="rounded-circle border border-primary border-opacity-25" style={{ width: '80px', height: '80px', objectFit: 'cover' }} alt={title} />
    </div>
    <div className="pricing_content flex-grow-1">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <h4 className="fw-bold mb-0 serif text-white fs-5">{title}</h4>
        <div className="dotted-line flex-grow-1 mx-3" style={{ borderBottom: '1px dotted rgba(255,255,255,0.1)', marginTop: '8px' }}></div>
        <span className="text-primary fw-bold fs-4">${price}</span>
      </div>
      <p className="text-muted small mb-0 opacity-75">{description}</p>
    </div>
  </div>
);

const PricingSection = () => {
  const services = [
    { title: "Classic Haircut", price: 35, description: "Precision cutting with hot towel finish", image: haircut },
    { title: "Signature Styling", price: 50, description: "Bespoke styling for any occasion", image: haircolor },
    { title: "Luxury Wash", price: 25, description: "Relaxing massage and deep conditioning", image: hairwash },
    { title: "Beard Sculpture", price: 30, description: "Detailed trimming and conditioning", image: haircut }
  ];

  return (
    <section className="pricing_area py-5" style={{ background: '#000000', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <h5 className="text-primary text-uppercase fw-bold mb-3" style={{ letterSpacing: '2px' }}>Our Pricing</h5>
            <h2 className="display-5 fw-bold serif text-white">Luxury Experiences</h2>
            <div className="mx-auto mt-3" style={{ width: '60px', height: '3px', background: '#ff4d4d' }}></div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            {services.slice(0, 2).map((s, i) => <PricingItem key={i} {...s} />)}
          </div>
          <div className="col-lg-6">
            {services.slice(2, 4).map((s, i) => <PricingItem key={i} {...s} />)}
          </div>
        </div>
        <div className="text-center mt-5">
          <a href="/price" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow-lg" style={{ background: '#ff4d4d', border: 'none' }}>View All Services</a>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
