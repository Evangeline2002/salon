import React from 'react';

const HipstylePricing = () => {
  const prices = [
    { name: "Hair Cut", price: "$10.00", text: "Their days lesser and every firmament" },
    { name: "Hair Color", price: "$15.00", text: "Their days lesser and every firmament" },
    { name: "Hair Straight", price: "$20.00", text: "Their days lesser and every firmament" },
    { name: "Shampoo", price: "$05.00", text: "Their days lesser and every firmament" },
    { name: "Hair Wash", price: "$08.00", text: "Their days lesser and every firmament" },
    { name: "Hair Shave", price: "$12.00", text: "Their days lesser and every firmament" },
    { name: "Men’s Facial", price: "$18.00", text: "Their days lesser and every firmament" },
    { name: "Wedding Style", price: "$40.00", text: "Their days lesser and every firmament" }
  ];

  return (
    <section id="pricing" className="py-5 bg-white">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold">Pricing Plan</h2>
          <p className="text-muted">Good morning forth gathering doesn't god gathering man and had moveth there dry sixth dominion rule divided behold after had he did not move.</p>
        </div>
        <div className="row g-4">
          {prices.map((p, i) => (
            <div key={i} className="col-md-6">
              <div className="d-flex justify-content-between align-items-center p-3 border-bottom hover-bg-light rounded transition">
                <div className="d-flex align-items-center gap-3">
                  <div style={{ width: '50px', height: '50px', background: '#f0f0f0', borderRadius: '50%' }}></div>
                  <div>
                    <h5 className="mb-0 fw-bold">{p.name}</h5>
                    <p className="text-muted small mb-0">{p.text}</p>
                  </div>
                </div>
                <h5 className="text-primary fw-bold mb-0">{p.price}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <section id="booking" className="py-5 bg-dark text-white rounded-5 my-5 mx-2 overflow-hidden shadow-lg">
        <div className="container p-lg-5">
          <div className="row align-items-center">
            <div className="col-lg-5 mb-5 mb-lg-0">
              <h2 className="display-5 fw-bold mb-4 text-white">Make an Appointment</h2>
              <p className="opacity-75 mb-4">Book your slot now and experience the best grooming services in town. Our artists are ready to transform your look.</p>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-primary p-2 rounded-circle"><i className="fas fa-phone text-white"></i></div>
                <span>+44 6532 986 652</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="bg-primary p-2 rounded-circle"><i className="fas fa-envelope text-white"></i></div>
                <span>hello@hipstyle.com</span>
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1 bg-white p-4 p-md-5 rounded-4 shadow">
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" className="form-control py-3" placeholder="Name *" />
                  </div>
                  <div className="col-md-6">
                    <input type="email" className="form-control py-3" placeholder="Email address *" />
                  </div>
                  <div className="col-md-6">
                    <select className="form-select py-3">
                      <option defaultValue>Select service*</option>
                      <option>Hair Cut</option>
                      <option>Hair Color</option>
                      <option>Shave</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <input type="text" className="form-control py-3" placeholder="Phone number *" />
                  </div>
                  <div className="col-md-6">
                    <input type="date" className="form-control py-3" />
                  </div>
                  <div className="col-md-6">
                    <select className="form-select py-3">
                      <option defaultValue>Time *</option>
                      <option>8 AM TO 10AM</option>
                      <option>10 AM TO 12PM</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <textarea className="form-control py-3" rows="4" placeholder="Your Note *"></textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="button" className="btn btn-primary btn-lg w-100 rounded-pill py-3 fw-bold">Make an Appointment</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HipstylePricing;
