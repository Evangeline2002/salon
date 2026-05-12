import React from 'react';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';

const AboutSection = () => {
  return (
    <section className="about_area py-5 bg-transparent">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-xl-6 col-lg-6 col-md-6 mb-5 mb-lg-0">
            <div className="about_thumbs position-relative">
              <div className="large_img_1">
                <img src={service1} className="img-fluid rounded-4 shadow-lg border border-white border-opacity-10" alt="About Main" />
              </div>
              <div className="small_img_1 position-absolute bottom-0 end-0 translate-middle-x mb-n5 d-none d-md-block" style={{ zIndex: 2, transform: 'translateX(20%)' }}>
                <img src={service2} className="img-fluid rounded-4 shadow-lg border-4 border-dark" style={{ width: '250px' }} alt="About Secondary" />
              </div>
            </div>
          </div>
          <div className="col-xl-5 offset-xl-1 col-lg-6 col-md-6">
            <div className="about_info px-lg-4">
              <div className="section_title mb-4 text-center text-md-start">
                <h5 className="text-primary text-uppercase fw-bold mb-3" style={{ letterSpacing: '2px' }}>About Us</h5>
                <h2 className="display-5 fw-bold mb-4 serif text-white">Boutique Salon in the Heart of the City</h2>
                <p className="text-muted opacity-75 mb-4">Experience the pinnacle of luxury grooming. Our boutique salon combines traditional techniques with modern sophistication, ensuring every visit is a journey of refinement.</p>
              </div>
              <div className="opening_hour mb-5 p-4 bg-transparent rounded-4 border border-white border-opacity-10" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(5px)' }}>
                <h4 className="fw-bold mb-3 small text-uppercase opacity-50 text-white">Opening Hours</h4>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-white">Mon - Sat</span>
                  <span className="text-primary fw-bold">10:00 am - 08:00 pm</span>
                </div>
              </div>
              <div className="text-center text-md-start">
                <a href="/about" className="btn btn-primary rounded-pill px-5 py-3 fw-bold transition-all">Discover More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
