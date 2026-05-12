import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';
import haircolorImg from '../assets/haircolor.jpg';

const ServicePage = () => {
  const services = [
    {
      title: "Executive Haircut",
      text: "Precision cutting tailored to your unique style and face shape, finished with a relaxing hot towel.",
      img: service1
    },
    {
      title: "Signature Styling",
      text: "Expert blowouts and styling for special events, weddings, or when you simply want to look your absolute best.",
      img: service2
    },
    {
      title: "Master Color & Wash",
      text: "Premium coloring services using high-end pigments, followed by a nourishing deep-cleansing wash.",
      img: haircolorImg
    },
    {
      title: "Beard Sculpture",
      text: "Detailed beard trimming and shaping to complement your features, using traditional razor techniques.",
      img: service1
    },
    {
      title: "Scalp Therapy",
      text: "Rejuvenating scalp treatments that promote hair health and provide a deeply relaxing experience.",
      img: service2
    },
    {
      title: "Classic Shave",
      text: "A traditional straight-razor shave with premium creams and soothing after-shave balms.",
      img: haircolorImg
    }
  ];

  return (
    <div className="service-page">
      <HipstyleNavbar />
      
      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white serif">Our Service</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> Service</p>
        </div>
      </section>

      {/* Services Section */}
      <section id="service" className="py-5 bg-transparent">
        <div className="container py-5 text-center">
          <div className="mb-5">
            <h5 className="text-primary text-uppercase mb-2 fw-bold">Our Expertise</h5>
            <h2 className="display-6 fw-bold text-white serif">Boutique Service Menu</h2>
            <p className="text-muted max-width-600 mx-auto opacity-75">Experience the art of grooming with our comprehensive range of services, designed to elevate your personal style.</p>
          </div>
          <div className="row g-4">
            {services.map((s, i) => (
              <div key={i} className="col-md-4">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100 transition-up" style={{ background: 'rgba(255,255,255,0.03)' }}>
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

      {/* Testimonials (Simulated review part) */}
      <section className="artist_part py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5 text-center">
          <h2 className="fw-bold mb-5 text-white serif">Client Reviews</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="bg-transparent border border-white border-opacity-10 p-4 p-md-5 rounded-4 shadow-lg italic text-white" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                <i className="fas fa-quote-left text-primary fs-1 mb-4"></i>
                <p className="fs-5 mb-4 text-muted opacity-75">"The attention to detail at Bevan Salon is simply unmatched. I've never felt more confident in my style. Truly a world-class experience in the heart of the city."</p>
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <img src="https://i.pravatar.cc/100?img=1" className="rounded-circle shadow-lg border border-primary border-2" style={{ width: '60px' }} alt="client" />
                  <div className="text-start">
                    <h5 className="fw-bold mb-0 text-white serif">Mosan Cameron</h5>
                    <p className="text-primary small mb-0 fw-bold">Executive of Fedex</p>
                  </div>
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

export default ServicePage;
