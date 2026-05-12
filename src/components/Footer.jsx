import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '80px 0 40px', background: '#050505', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'white' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '4rem',
          marginBottom: '4rem'
        }}>
          <div>
            <div className="logo" style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1.5rem' }}>
              VELOURA<span style={{ color: '#FF8C00' }}>.</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem', maxWidth: '300px' }}>
              Experience the pinnacle of luxury grooming and beauty. We are dedicated to providing an exceptional experience for every client.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <i className="fab fa-instagram" style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}></i>
              <i className="fab fa-facebook" style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}></i>
              <i className="fab fa-twitter" style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}></i>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
              <li><a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
              <li><a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
              <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a></li>
              <li><a href="#pricing" style={{ color: 'inherit', textDecoration: 'none' }}>Booking</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>Services</h4>
            <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
              <li>Hair Styling</li>
              <li>Skincare</li>
              <li>Beard Grooming</li>
              <li>Nail Care</li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: 0 }}>
              <li style={{ display: 'flex', gap: '1rem' }}><i className="fas fa-map-marker-alt" style={{ color: '#FF8C00' }}></i> 123 Luxury Ave, NY 10001</li>
              <li style={{ display: 'flex', gap: '1rem' }}><i className="fas fa-phone" style={{ color: '#FF8C00' }}></i> +1 (555) 000-1234</li>
              <li style={{ display: 'flex', gap: '1rem' }}><i className="fas fa-envelope" style={{ color: '#FF8C00' }}></i> hello@veloura.com</li>
            </ul>
          </div>
        </div>

        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.8rem'
        }}>
          &copy; {new Date().getFullYear()} Veloura Luxury Salon. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
