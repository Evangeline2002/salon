import React from 'react';
import { Link } from 'react-router-dom';

const HipstyleNavbar = () => {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  return (
    <header className="main_menu" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(15px)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      padding: '12px 0'
    }}>
      <div className="container">
        <nav className="navbar navbar-expand-lg p-0 d-flex justify-content-between align-items-center">
          {/* Logo Section */}
          <Link className="navbar-brand d-flex align-items-center m-0" to="/" style={{ flex: '0 0 auto' }}>
            <div style={{ position: 'relative', width: '38px', height: '38px', background: 'var(--primary-gradient)', borderRadius: '8px', marginRight: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(255,77,77,0.3)' }}>
              <i className="fas fa-scissors text-white fs-5"></i>
            </div>
            <div className="d-flex flex-column">
              <span className="fw-bold fs-4 serif" style={{ color: '#fff', lineHeight: '1', letterSpacing: '1px' }}>BEVAN</span>
              <span className="small fw-bold text-primary" style={{ fontSize: '9px', letterSpacing: '4px', marginTop: '1px' }}>SALON</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="collapse navbar-collapse justify-content-center" id="mainMenu">
            <ul className="navbar-nav align-items-center">
              <li className="nav-item mx-2"><Link className="nav-link fw-bold" to="/">Home</Link></li>
              <li className="nav-item mx-2"><Link className="nav-link fw-bold" to="/about">About Us</Link></li>
              <li className="nav-item mx-2"><Link className="nav-link fw-bold" to="/service">Service</Link></li>
              <li className="nav-item mx-2"><Link className="nav-link fw-bold" to="/price">Pricing</Link></li>
              

              <li className="nav-item mx-2"><Link className="nav-link fw-bold" to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Icons & Actions Section */}
          <div className="d-flex align-items-center gap-3" style={{ flex: '0 0 auto' }}>
            <div className="d-none d-md-flex align-items-center gap-3 me-3 border-end pe-3 border-white border-opacity-10">
              <div className="dropdown">
                <span className="text-white small cursor-pointer" data-bs-toggle="dropdown">EN <i className="fas fa-caret-down text-primary"></i></span>
                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-3 bg-dark" style={{ border: '1px solid rgba(255,255,255,0.1) !important' }}>
                  <li><button className="dropdown-item small text-white hover-primary">🇺🇸 English</button></li>
                  <li><button className="dropdown-item small text-white hover-primary">🇫🇷 French</button></li>
                </ul>
              </div>
            </div>

            <button className="btn btn-link text-white p-0 shadow-none" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <i className="fas fa-search"></i>
            </button>

            <div className="position-relative">
              <Link to="/cart" className="text-white fs-5">
                <i className="fas fa-shopping-bag"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-primary" style={{ fontSize: '9px', padding: '3px 5px' }}>3</span>
              </Link>
            </div>

            <div className="dropdown d-none d-md-block">
              <div className="text-white fs-5 cursor-pointer" data-bs-toggle="dropdown">
                <i className="fas fa-user-circle"></i>
              </div>
              <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-3 bg-dark p-2" style={{ borderRadius: '12px', minWidth: '200px', border: '1px solid rgba(255,255,255,0.1) !important' }}>
                <li><Link className="dropdown-item py-2 rounded-3 text-white" to="/login"><i className="fas fa-sign-in-alt me-2 text-primary"></i> Login</Link></li>
                <li><Link className="dropdown-item py-2 rounded-3 text-white" to="/register"><i className="fas fa-user-plus me-2 text-primary"></i> Register</Link></li>
                <li><hr className="dropdown-divider border-white border-opacity-10" /></li>
                <li><Link className="dropdown-item py-2 rounded-3 text-white" to="/account"><i className="fas fa-cog me-2 text-primary"></i> My Account</Link></li>
              </ul>
            </div>

            <button className="navbar-toggler border-0 shadow-none p-0 ms-2" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu">
              <i className="fas fa-bars fs-4 text-white"></i>
            </button>
          </div>
        </nav>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="position-absolute top-100 start-0 w-100 p-3 shadow-lg" style={{ zIndex: 999, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="container">
            <div className="input-group">
              <input type="text" className="form-control border-0 bg-white bg-opacity-10 text-white px-4" placeholder="Search for styles, services..." autoFocus style={{ borderRadius: '10px 0 0 10px' }} />
              <button className="btn btn-primary px-4" style={{ borderRadius: '0 10px 10px 0' }}>Search</button>
              <button className="btn btn-link text-white ms-2 text-decoration-none" onClick={() => setIsSearchOpen(false)}><i className="fas fa-times"></i></button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .nav-link { color: rgba(255,255,255,0.7) !important; font-size: 13px; text-transform: uppercase; letter-spacing: 2px; transition: 0.3s; padding: 10px 15px !important; }
        .nav-link:hover { color: #ff4d4d !important; transform: translateY(-2px); }
        .cursor-pointer { cursor: pointer; }
        .serif { font-family: 'Playfair Display', serif !important; }
        .hover-primary:hover { background: rgba(255,77,77,0.1) !important; color: #ff4d4d !important; }
        .dropdown-item:hover { background: rgba(255,255,255,0.05) !important; color: #ff4d4d !important; }
        
        @media (max-width: 991px) {
          .navbar-collapse {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0,0,0,0.9);
            backdrop-filter: blur(20px);
            padding: 30px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.5);
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
          .nav-item { margin: 15px 0; text-align: center; }
          .nav-link { font-size: 16px; }
        }
      `}</style>
    </header>
  );
};

export default HipstyleNavbar;
