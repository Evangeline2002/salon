import { Link } from 'react-router-dom';
import React from 'react';
// Correct standalone Link import
import haircutImg from '../assets/haircut.jpg';
import haircolorImg from '../assets/haircolor.jpg';
import hairwashImg from '../assets/hairwash.jpg';
import hairshaveImg from '../assets/hairsave.jpg';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';

const HipstyleServices = () => {
  const services = [
    {
      title: "Stylish Hair Cut",
      text: "Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had",
      img: haircutImg
    },
    {
      title: "Wedding Hair",
      text: "Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had",
      img: service2
    },
    {
      title: "Color & Hair Wash",
      text: "Good morning forth gathering does god gathering man and had moveth there dry so dominion rule divided had",
      img: haircolorImg
    }
  ];

  return (
    <>
      {/* About Section */}
      <section id="about" className="py-5 bg-transparent">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="row g-3">
                <div className="col-6">
                  <img src={service1} className="img-fluid rounded-4 shadow-lg border border-white border-opacity-10" alt="About 1" />
                </div>
                <div className="col-6 mt-5">
                  <img src={service2} className="img-fluid rounded-4 shadow-lg border border-white border-opacity-10" alt="About 2" />
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1 text-white">
              <div className="about_text">
                <h5 className="text-primary mb-3 text-uppercase fw-bold" style={{ letterSpacing: '2px' }}>About us</h5>
                <h2 className="display-5 fw-bold mb-4 serif">Connect with your dream style</h2>
                <p className="text-muted mb-4 opacity-75">Seed spirit replenish cattle one moved air created. Them fill dont be fed isnt to he shall god good spirit they are the. Hath Itself their second ifruitful a moving their creature living every i replenish land and had hen lesser for their good quality products</p>
                <a href="#" className="btn btn-primary rounded-pill px-5 py-3 fw-bold">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="service" className="py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5 text-center">
          <div className="mb-5 text-white">
            <h5 className="text-primary text-uppercase mb-2 fw-bold">Our Expertise</h5>
            <h2 className="display-6 fw-bold serif">Service Expectation</h2>
            <p className="text-muted max-width-600 mx-auto opacity-75">Good morning forth gathering doesn't god gathering man and had moveth there dry sixth dominion rule divided behold after had he did not move.</p>
          </div>
          <div className="row g-4">
            {services.map((s, i) => (
              <div key={i} className="col-md-4">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100 transition-up" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                  <img src={s.img} className="card-img-top" style={{ height: '250px', objectFit: 'cover', opacity: 0.8 }} alt={s.title} />
                  <div className="card-body p-4 text-white">
                    <h4 className="fw-bold mb-3 serif">{s.title}</h4>
                    <p className="text-muted small mb-4 opacity-75">{s.text}</p>
                    <a href="#" className="text-primary fw-bold text-decoration-none small">READ MORE +</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Gallery Section */}
      <section id="gallery" className="py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5">
          <div className="mb-5 text-center text-white">
            <h5 className="text-primary text-uppercase mb-2 fw-bold">Our Work</h5>
            <h2 className="display-6 fw-bold serif">Style Gallery</h2>
          </div>
          <div className="row g-3">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop"
            ].map((img, i) => (
              <div key={i} className="col-md-4 col-sm-6">
                <div className="gallery_item overflow-hidden rounded-4 shadow-lg position-relative" style={{ height: '300px' }}>
                  <img src={img} className="img-fluid w-100 h-100 object-fit-cover transition-scale" style={{ opacity: 0.8 }} alt={`Gallery ${i}`} />
                  <div className="gallery_overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center opacity-0 transition-all" style={{ background: 'rgba(255,77,77,0.8)' }}>
                    <i className="fas fa-search-plus text-white fs-3"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      

      {/* Pricing Section */}
      <section id="pricing-home" className="py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5">
          <div className="mb-5 text-center text-white">
            <div className="d-inline-block p-3 rounded-circle bg-primary bg-opacity-10 mb-3">
              <i className="fas fa-tags text-primary fs-3"></i>
            </div>
            <h2 className="display-6 fw-bold serif">Pricing Plan</h2>
          </div>
          <div className="row g-4">
            <div className="col-lg-6">
              {[
                { name: "Hair Cut", price: "$10.00", text: "Their days lesser and every firmament", img: haircutImg },
                { name: "Hair Color", price: "$10.00", text: "Their days lesser and every firmament", img: haircolorImg },
                { name: "Hair Straight", price: "$10.00", text: "Their days lesser and every firmament", img: service1 }
              ].map((item, i) => (
                <div key={i} className="pricing_item_home d-flex align-items-center gap-3 mb-4">
                   <img src={item.img} className="rounded-circle shadow-lg border border-primary border-opacity-25" style={{ width: '60px', height: '60px', objectFit: 'cover' }} alt={item.name} />
                   <div className="flex-grow-1">
                      <div className="d-flex align-items-baseline gap-2">
                        <h5 className="fw-bold mb-0 serif text-white">{item.name}</h5>
                        <div className="dotted-line flex-grow-1 border-bottom border-primary border-opacity-25" style={{ borderStyle: 'dotted !important', height: '1px' }}></div>
                        <h5 className="text-primary fw-bold mb-0 serif">{item.price}</h5>
                      </div>
                      <p className="text-muted small mb-0 opacity-75">{item.text}</p>
                   </div>
                </div>
              ))}
            </div>
            <div className="col-lg-6">
              {[
                { name: "Hair Wash", price: "$10.00", text: "Their days lesser and every firmament", img: hairwashImg },
                { name: "Hair Shave", price: "$10.00", text: "Their days lesser and every firmament", img: hairshaveImg },
                { name: "Men’s Facial", price: "$10.00", text: "Their days lesser and every firmament", img: service2 }
              ].map((item, i) => (
                <div key={i} className="pricing_item_home d-flex align-items-center gap-3 mb-4">
                   <img src={item.img} className="rounded-circle shadow-lg border border-primary border-opacity-25" style={{ width: '60px', height: '60px', objectFit: 'cover' }} alt={item.name} />
                   <div className="flex-grow-1">
                      <div className="d-flex align-items-baseline gap-2">
                        <h5 className="fw-bold mb-0 serif text-white">{item.name}</h5>
                        <div className="dotted-line flex-grow-1 border-bottom border-primary border-opacity-25" style={{ borderStyle: 'dotted !important', height: '1px' }}></div>
                        <h5 className="text-primary fw-bold mb-0 serif">{item.price}</h5>
                      </div>
                      <p className="text-muted small mb-0 opacity-75">{item.text}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-5">
            <Link to="/price" className="btn btn-outline-primary rounded-pill px-5 py-2 fw-bold">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5">
          <div className="rounded-4 p-5 text-center text-white shadow-lg overflow-hidden position-relative" style={{ background: 'linear-gradient(135deg, #ff4d4d 0%, #a70000 100%)' }}>
            <div className="position-absolute" style={{ top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            <div className="position-absolute" style={{ bottom: '-30px', left: '-30px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            
            <h5 className="text-uppercase mb-3 fw-bold" style={{ letterSpacing: '3px' }}>Limited Time Only</h5>
            <h2 className="display-4 fw-bold mb-4 serif">Get 30% Off Your First Visit</h2>
            <p className="fs-5 mb-5 opacity-90 mx-auto" style={{ maxWidth: '700px' }}>
              Experience luxury hair care at its finest. Book your first appointment today and enjoy an exclusive discount on any service.
            </p>
            <Link to="/contact" className="btn btn-light rounded-pill px-5 py-3 fw-bold shadow-lg transition-up" style={{ color: '#ff4d4d' }}>Claim Offer Now</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5">
          <div className="mb-5 text-center text-white">
            <h5 className="text-primary text-uppercase mb-2 fw-bold">Clients Love Us</h5>
            <h2 className="display-6 fw-bold serif">Customer Reviews</h2>
          </div>
          <div className="row g-4">
            {[
              { name: "Mosan Cameron", role: "Fashion Designer", text: "Also made from. Give may saying meat there from heaven it lights face had is gathered god dea earth light for life may itself shall whales made.", img: "https://i.pravatar.cc/80?u=client1" },
              { name: "Emilly Blunt", role: "Marketing Executive", text: "Multiply sea night grass fourth day sea lesser rule open subdue female fill which them Blessed, give fill lesser bearing multiply sea night grass.", img: "https://i.pravatar.cc/80?u=client2" },
              { name: "Harvard Milan", role: "Business Owner", text: "Second divided from form fish beast made every of seas all gathered us saying he our dominion twon Second divided from form fish.", img: "https://i.pravatar.cc/80?u=client3" }
            ].map((review, i) => (
              <div key={i} className="col-md-4">
                <div className="testimonial_card h-100 p-4 bg-transparent border border-white border-opacity-10 rounded-4 shadow-lg transition-up text-white" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}>
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <img src={review.img} className="rounded-circle border border-primary border-2 shadow-sm" alt={review.name} width="60" height="60" />
                    <div>
                      <h6 className="fw-bold mb-0 serif">{review.name}</h6>
                      <p className="text-primary small mb-0 fw-bold">{review.role}</p>
                    </div>
                  </div>
                  <div className="mb-3 text-warning small">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="text-muted small lh-lg opacity-75">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .transition-up { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .transition-up:hover { transform: translateY(-10px); box-shadow: 0 10px 30px rgba(255,77,77,0.2) !important; }
        .transition-scale { transition: transform 0.5s ease; }
        .artist_item:hover .transition-scale { transform: scale(1.05); }
        .gallery_item:hover .transition-scale { transform: scale(1.1); }
        .gallery_item:hover .gallery_overlay { opacity: 1 !important; }
        .transition-all { transition: all 0.3s ease; }
        .hover-primary:hover { color: #ff4d4d !important; }
        .pricing_item_home { transition: background 0.3s ease; }
        .pricing_item_home:hover { background: rgba(255,77,77,0.1) !important; }
      `}</style>
    </>
  );
};

export default HipstyleServices;
