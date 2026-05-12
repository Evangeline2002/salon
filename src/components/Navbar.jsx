import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: '1.5rem 0',
      zIndex: 1000,
      background: 'rgba(10, 10, 10, 0.8)',
      backdropFilter: 'blur(10px)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="logo" style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          letterSpacing: '1px'
        }}>
          VELOURA<span style={{ color: 'var(--primary)' }}>.</span>
        </div>

        <div className="nav-links" style={{
          display: 'flex',
          gap: '2.5rem',
          alignItems: 'center',
          fontSize: '0.9rem',
          fontWeight: '500'
        }}>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#pricing">Pricing</a>
        </div>

        <button className="btn-white" style={{
          padding: '0.6rem 1.8rem',
          fontSize: '0.9rem'
        }}>
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
