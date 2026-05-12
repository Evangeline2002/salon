import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    text: "The best grooming experience I've ever had. The attention to detail and the atmosphere are truly world-class. A hidden gem in the city.",
    author: "James Wilson",
    role: "Regular Client",
    image: "https://i.pravatar.cc/100?img=1"
  },
  {
    text: "I've been to many luxury salons, but Hipstyle stands out for its personalized service and impeccable style. Highly recommended!",
    author: "Sarah Jenkins",
    role: "Fashion Designer",
    image: "https://i.pravatar.cc/100?img=5"
  },
  {
    text: "Professional, elegant, and consistent. The gold standard for modern barbering. I wouldn't go anywhere else for my styling needs.",
    author: "Robert Taylor",
    role: "Business Executive",
    image: "https://i.pravatar.cc/100?img=8"
  }
];

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonial_area py-5" style={{ background: '#000000', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h5 className="text-primary text-uppercase fw-bold mb-4" style={{ letterSpacing: '2px' }}>Testimonials</h5>
            <div className="testimonial_slider position-relative py-4">
              {testimonials.map((t, i) => (
                <div 
                  key={i} 
                  className={`testimonial_item transition-all duration-1000 ${i === activeIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 position-absolute top-0 start-0 w-100'}`}
                  style={{ pointerEvents: i === activeIndex ? 'all' : 'none' }}
                >
                  <p className="display-6 serif italic mb-5 text-white opacity-90" style={{ lineHeight: '1.4' }}>"{t.text}"</p>
                  <div className="d-flex align-items-center justify-content-center">
                    <img src={t.image} className="rounded-circle border border-primary border-2 me-3" style={{ width: '60px', height: '60px' }} alt={t.author} />
                    <div className="text-start">
                      <h4 className="fw-bold mb-0 serif text-white">{t.author}</h4>
                      <p className="text-muted small mb-0 opacity-75">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-center gap-2 mt-5">
              {testimonials.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-circle border-0 transition-all ${i === activeIndex ? 'bg-primary' : 'bg-white opacity-25'}`}
                  style={{ width: i === activeIndex ? '30px' : '10px', height: '10px' }}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
