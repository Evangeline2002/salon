import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import hero1 from '../assets/hero_slide1.png';
import hero2 from '../assets/hero_slide2.png';
import hero3 from '../assets/hero_slide3.png';

const slides = [
  {
    image: hero1,
    title: "Choose Your Style",
    description: "Integer porttitor, elit quis lobortis bibendum, ligula tellus condimentum leo, eu suscipit odio nisi non tortor. Morbi accumsan molestie libero."
  },
  {
    image: hero2,
    title: "The Art of Shaving",
    description: "Experience the ultimate traditional straight razor shave in a luxurious and relaxing atmosphere."
  },
  {
    image: hero3,
    title: "Luxury Grooming",
    description: "Modern boutique salon in the heart of the city, providing premium services for the modern gentleman."
  }
];

const HipstyleHero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="hero_slider" style={{ 
      position: 'relative', 
      height: '100vh', 
      width: '100%', 
      overflow: 'hidden',
      background: '#000'
    }}>
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slides[current].image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
          }}
        >
          <div className="container">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1 className="display-1 fw-bold text-white mb-4 serif" style={{ letterSpacing: '2px' }}>
                {slides[current].title}
              </h1>
              <p className="text-white opacity-75 mb-5 fs-5 mx-auto" style={{ maxWidth: '700px', lineHeight: '1.8' }}>
                {slides[current].description}
              </p>
              <div className="banner_btn">
                <a href="#booking" className="btn btn-primary rounded-pill px-5 py-3 fw-bold" style={{ background: '#ff4d4d', border: 'none' }}>
                  Know More
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Controls */}
      <div className="slider_controls" style={{
        position: 'absolute',
        bottom: '50px',
        left: '0',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
        zIndex: 10
      }}>
        <button onClick={prevSlide} className="control_btn">
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="dots d-flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? '30px' : '10px',
                height: '4px',
                background: i === current ? '#ff4d4d' : 'rgba(255,255,255,0.5)',
                borderRadius: '2px',
                cursor: 'pointer',
                transition: '0.3s'
              }}
            />
          ))}
        </div>
        <button onClick={nextSlide} className="control_btn">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <style>{`
        .control_btn {
          background: rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          width: 45px;
          height: 45px;
          border-radius: 5px;
          display: flex;
          alignItems: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
        }
        .control_btn:hover {
          background: #ff4d4d;
          border-color: #ff4d4d;
        }
        .serif { font-family: 'Playfair Display', serif !important; }
      `}</style>
    </section>
  );
};

export default HipstyleHero;
