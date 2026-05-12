import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';

const AboutPage = () => {
  return (
    <div className="about-page">
      <HipstyleNavbar />
      
      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white">About Us</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> About Us</p>
        </div>
      </section>

      {/* About Section (Reused content) */}
      <section className="about_part py-5 bg-transparent">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="row g-3">
                <div className="col-6">
                  <img src={service1} className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25" alt="About 1" />
                </div>
                <div className="col-6 mt-5">
                  <img src={service2} className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25" alt="About 2" />
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1 text-white text-center text-lg-start">
              <div className="about_text">
                <h5 className="text-primary mb-3 text-uppercase fw-bold" style={{ letterSpacing: '2px' }}>About us</h5>
                <h2 className="display-5 fw-bold mb-4 serif">Connect with your dream style</h2>
                <p className="text-muted mb-4 opacity-75">Seed spirit replenish cattle one moved air created. Them fill dont be fed isnt to he shall god good spirit they are the. Hath Itself their second ifruitful a moving their creature living every i replenish land and had hen lesser for their good quality products</p>
                <p className="text-muted mb-4 opacity-75">Seed spirit replenish cattle one moved air created. Them fill dont be fed isnt to he shall god good spirit they are the. Hath Itself their second ifruitful a moving their creature living every</p>
                <a href="#" className="btn btn-primary rounded-pill px-5 py-3 fw-bold">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </section>


      <HipstyleFooter />
    </div>
  );
};

export default AboutPage;
