import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';
import haircutImg from '../assets/haircut.jpg';
import haircolorImg from '../assets/haircolor.jpg';
import hairwashImg from '../assets/hairwash.jpg';
import hairshaveImg from '../assets/hairsave.jpg';
import service1 from '../assets/service1.png';
import service2 from '../assets/service2.png';



const PricingPage = () => {
  const categories = [
    {
      title: "Hair Styling",
      items: [
        { name: "Hair Cut", price: "$10.00", text: "Masterful precision cuts", img: haircutImg },
        { name: "Hair Color", price: "$10.00", text: "Premium vibrant coloring", img: haircolorImg },
        { name: "Hair Straight", price: "$10.00", text: "Sleek and smooth styling", img: service1 },
        { name: "Wedding Style", price: "$10.00", text: "Elegant bridal hair design", img: service1 }
      ]
    },
    {
      title: "Grooming & Care",
      items: [
        { name: "Shampoo", price: "$10.00", text: "Refreshing deep cleanse", img: hairwashImg },
        { name: "Hair Wash", price: "$10.00", text: "Nourishing scalp treatment", img: hairwashImg },
        { name: "Hair Shave", price: "$10.00", text: "Traditional razor shave", img: hairshaveImg },
        { name: "Men’s Facial", price: "$10.00", text: "Rejuvenating skin therapy", img: service2 }
      ]
    }
   ];

  return (
    <div className="pricing-page">
      <HipstyleNavbar />
      
      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white serif">Pricing Plan</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> Pricing Plan</p>
        </div>
      </section>

      {/* Pricing Part */}
      <section className="priceing_part py-5 bg-transparent">
        <div className="container py-5">
          {categories.map((cat, index) => (
            <div key={index} className="category-section mb-5">
              <div className="row mb-5 text-center text-white">
                <div className="col-lg-12">
                  <h3 className="text-primary text-uppercase fw-bold tracking-wider mb-2" style={{ fontSize: '1rem' }}>{cat.title}</h3>
                  <div className="bg-primary mx-auto mb-4" style={{ width: '40px', height: '2px' }}></div>
                </div>
              </div>
              <div className="row g-5">
                {cat.items.map((item, i) => (
                  <div key={i} className="col-md-6">
                    <div className="single_pricing_item d-flex align-items-center gap-4 mb-4">
                       <img src={item.img} className="rounded-4 shadow-lg border border-white border-opacity-10" style={{ width: '80px', height: '80px', objectFit: 'cover' }} alt={item.name} />
                       <div className="single_pricing_text flex-grow-1">
                          <div className="d-flex align-items-baseline gap-2">
                            <h4 className="fw-bold mb-0 serif text-white fs-5">{item.name}</h4>
                            <div className="dotted-line flex-grow-1 border-bottom border-white border-opacity-10" style={{ borderStyle: 'dotted !important', height: '1px' }}></div>
                            <h4 className="text-primary fw-bold mb-0 serif fs-5">{item.price}</h4>
                          </div>
                          <p className="text-muted small mb-0 opacity-75 mt-1">{item.text}</p>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Part */}
      <section className="review_part py-5 bg-transparent" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5 text-center">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="client_review_single p-5 bg-transparent border border-white border-opacity-10 shadow-lg rounded-4 text-white" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                <i className="fas fa-quote-left text-primary fs-1 mb-4"></i>
                <div className="client_review_text">
                  <p className="text-muted fs-5 lh-lg mb-4 opacity-75">"Also made from. Give may saying meat there from heaven it lights face had is gathered god dea earth light for life may itself shall whales made they're blessed whales also made from give may saying meat. There from heaven it lights face had amazing place"</p>
                </div>
                <div className="client_img mb-3">
                  <img src="https://i.pravatar.cc/80?u=client2" className="rounded-circle shadow-lg border border-primary border-2" alt="Client" />
                </div>
                <h4 className="fw-bold mb-1 serif text-white">Mosan Cameron</h4>
                <p className="text-primary small mb-0 fw-bold text-uppercase tracking-wider">Executive of Fedex</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HipstyleFooter />
    </div>
  );
};

export default PricingPage;
