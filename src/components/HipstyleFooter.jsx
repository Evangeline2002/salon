import React from 'react';

const HipstyleFooter = () => {
  return (
    <footer className="footer-area bg-dark text-white" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', background: '#000' }}>
      <div className="container py-5">
        <div className="row g-5 py-5">
          {/* Brand Info */}
          <div className="col-xl-4 col-sm-6 col-lg-4">
            <div className="d-flex align-items-center mb-4">
              <div style={{ position: 'relative', width: '30px', height: '30px', background: '#ff4d4d', borderRadius: '5px', marginRight: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className="fas fa-scissors text-white fs-6"></i>
              </div>
              <h2 className="serif fw-bold mb-0 text-white">BEVAN</h2>
            </div>
            <h4 className="fw-bold mb-3 text-white small text-uppercase">About Us</h4>
            <p className="text-muted mb-4 opacity-75" style={{ lineHeight: '1.8' }}>
              Do you want to be even more successful? Learn to love learning and growth. The more effort you put into improving your skills, the bigger the payoff you will get. Realize that things
            </p>
            <p className="text-muted mb-4 opacity-75 small">The more effort you put into improving your skills, the bigger the stil now</p>
            <div className="social_icon d-flex gap-3">
              <a href="#" className="text-white opacity-75 hover-primary"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white opacity-75 hover-primary"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-white opacity-75 hover-primary"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          {/* Quick Links / Contact Info */}
          <div className="col-xl-3 col-sm-6 col-lg-4">
            <h4 className="fw-bold mb-4 text-uppercase tracking-wider small text-white">Contact us</h4>
            <div className="contact_info mb-4">
              <h5 className="text-white serif mb-1">Los angeles, United States</h5>
              <p className="text-muted small mb-0">659, Rocky beach bullevard, santa monica, Rocky beach, USA.</p>
            </div>
            <div className="contact_info">
              <h5 className="text-white serif mb-1">+44 6532 986 652</h5>
              <p className="text-muted small mb-0">Mon to Fri 9am to 6 pm.</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-xl-4 col-sm-8 col-lg-4">
            <h4 className="fw-bold mb-4 text-uppercase tracking-wider small text-white">Newsletter</h4>
            <p className="text-muted mb-4 opacity-75">Stay updated with our latest trends The more effort you put into improving your skills, the bigger the payoff you will get realize that things.</p>
            <div className="input-group">
              <input type="email" className="form-control bg-dark border-secondary text-white py-3" placeholder="Your Email Address" style={{ borderRadius: '0' }} />
              <button className="btn btn-primary px-4" type="button" style={{ borderRadius: '0', background: '#ff4d4d', border: 'none' }}>
                <i className="ti-angle-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-4 border-top border-white border-opacity-10" style={{ background: '#0a0a0a' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <p className="text-muted small mb-0">&copy; {new Date().getFullYear()} Bevan Salon Boutique. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
               <div className="d-flex gap-4 justify-content-center justify-content-md-end text-muted small">
                  <span><i className="fas fa-envelope text-primary me-2"></i> info@bevansalon.com</span>
                  <span><i className="fas fa-phone text-primary me-2"></i> +44 6532 986 652</span>
               </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hover-primary:hover { color: #ff4d4d !important; }
      `}</style>
    </footer>
  );
};

export default HipstyleFooter;
