import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <HipstyleNavbar />

      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white serif">Contact Us</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> Contact Us</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map py-5 bg-transparent">
        <div className="container">
          <div className="rounded-4 overflow-hidden shadow-lg border border-white border-opacity-10" style={{ height: '480px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.846394541737!2d-118.491191!3d34.019454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2a4d74d32634d%3A0x6b0a1d6363a4d74d!2sSanta%20Monica%2C%20CA%2C%20USA!5e0!3m2!1sen!2sin!4v1715510000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section py-5 bg-transparent">
        <div className="container py-5">
          <div className="row mb-4">
            <div className="col-12">
              <h2 className="contact-title text-white fw-bold serif mb-4">Get in Touch</h2>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-8 mb-5 mb-lg-0">
              <form className="form-contact contact_form p-0 bg-transparent" action="#" id="contactForm">
                <div className="row g-3">
                  <div className="col-12">
                    <div className="form-group">
                      <textarea className="form-control bg-dark text-white border-secondary rounded-4 p-4" name="message" id="message" rows="9" placeholder="Enter Message" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}></textarea>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <input className="form-control bg-dark text-white border-secondary rounded-pill px-4 py-3" name="name" id="name" type="text" placeholder="Enter your name" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }} />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <input className="form-control bg-dark text-white border-secondary rounded-pill px-4 py-3" name="email" id="email" type="email" placeholder="Enter email address" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }} />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <input className="form-control bg-dark text-white border-secondary rounded-pill px-4 py-3" name="subject" id="subject" type="text" placeholder="Enter Subject" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }} />
                    </div>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="submit" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow-lg text-uppercase" style={{ background: '#ff4d4d', border: 'none', letterSpacing: '2px' }}>Send Message</button>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-4 ps-lg-5">
              <div className="media contact-info d-flex align-items-start gap-4 mb-5 text-white">
                <span className="contact-info__icon fs-3 text-primary"><i className="fas fa-home"></i></span>
                <div className="media-body">
                  <h3 className="fw-bold mb-1 serif fs-5">Buttonwood, California.</h3>
                  <p className="text-muted mb-0 opacity-75">Rosemead, CA 91770</p>
                </div>
              </div>
              <div className="media contact-info d-flex align-items-start gap-4 mb-5 text-white">
                <span className="contact-info__icon fs-3 text-primary"><i className="fas fa-mobile-alt"></i></span>
                <div className="media-body">
                  <h3 className="fw-bold mb-1 serif fs-5">00 (440) 9865 562</h3>
                  <p className="text-muted mb-0 opacity-75">Mon to Fri 9am to 6pm</p>
                </div>
              </div>
              <div className="media contact-info d-flex align-items-start gap-4 text-white">
                <span className="contact-info__icon fs-3 text-primary"><i className="fas fa-envelope"></i></span>
                <div className="media-body">
                  <h3 className="fw-bold mb-1 serif fs-5">support@colorlib.com</h3>
                  <p className="text-muted mb-0 opacity-75">Send us your query anytime!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HipstyleFooter />
    </div>
  );
};

export default ContactPage;
