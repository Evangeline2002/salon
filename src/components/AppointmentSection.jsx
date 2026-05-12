import React from 'react';

const AppointmentSection = () => {
  return (
    <section id="appointment" className="appointment_area py-5" style={{ background: '#000000', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-7">
            <div className="appointment_form_wrap p-5 rounded-5 shadow-lg border border-white border-opacity-10" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
              <h2 className="display-6 fw-bold serif mb-4 text-white">Make an Appointment</h2>
              <p className="text-muted mb-5 opacity-75">Reserve your time with our master artisans. We'll confirm your appointment shortly via email.</p>
              
              <form action="#" className="row g-4">
                <div className="col-md-6">
                  <div className="form-floating mb-3">
                    <input type="text" className="form-control border-0 border-bottom rounded-0 bg-transparent px-0 text-white" id="name" placeholder="Full Name" style={{ borderBottomColor: 'rgba(255,255,255,0.1) !important' }} />
                    <label htmlFor="name" className="px-0 opacity-50 text-white">Full Name</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-floating mb-3">
                    <input type="email" className="form-control border-0 border-bottom rounded-0 bg-transparent px-0 text-white" id="email" placeholder="Email Address" style={{ borderBottomColor: 'rgba(255,255,255,0.1) !important' }} />
                    <label htmlFor="email" className="px-0 opacity-50 text-white">Email Address</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating mb-4">
                    <textarea className="form-control border-0 border-bottom rounded-0 bg-transparent px-0 text-white" id="message" placeholder="Special Requirements" style={{ height: '100px', borderBottomColor: 'rgba(255,255,255,0.1) !important' }}></textarea>
                    <label htmlFor="message" className="px-0 opacity-50 text-white">Special Requirements</label>
                  </div>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary rounded-pill px-5 py-3 fw-bold w-100 w-md-auto transition-all hover-scale" style={{ background: '#ff4d4d', border: 'none' }}>Send Request</button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="col-lg-4 offset-lg-1">
            <div className="contact_info_sidebar h-100 d-flex flex-column justify-content-center text-white">
              <div className="info_item mb-5">
                <h4 className="fw-bold serif mb-3">Visit Our Studio</h4>
                <p className="text-muted opacity-75">123 Luxury Lane, Mayfair<br />London, W1J 7JZ</p>
              </div>
              
              <div className="info_item mb-5">
                <h4 className="fw-bold serif mb-3">Direct Contact</h4>
                <p className="text-primary fw-bold mb-1">info@hipstyle.com</p>
                <p className="fw-bold">+44 6532 986 652</p>
              </div>
              
              <div className="info_item">
                <h4 className="fw-bold serif mb-3">Boutique Hours</h4>
                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Mon - Fri</span>
                  <span className="fw-bold text-white">09:00 - 20:00</span>
                </div>
                <div className="d-flex justify-content-between small text-muted">
                  <span>Sat - Sun</span>
                  <span className="fw-bold text-white">10:00 - 18:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
