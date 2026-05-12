import React from 'react';

const TeamMember = ({ name, role, image }) => (
  <div className="col-lg-4 col-md-6 mb-4">
    <div className="team_member text-center p-4 bg-white rounded-4 shadow-sm border border-primary border-opacity-10 transition-up">
      <div className="member_thumb mb-4 position-relative d-inline-block">
        <img src={image} className="rounded-circle border border-primary border-3" style={{ width: '180px', height: '180px', objectFit: 'cover' }} alt={name} />
      </div>
      <h3 className="fw-bold serif mb-1">{name}</h3>
      <p className="text-primary small text-uppercase fw-bold mb-3" style={{ letterSpacing: '1px' }}>{role}</p>
      <div className="social_links d-flex justify-content-center gap-3 opacity-50">
        <a href="#" className="text-dark"><i className="fab fa-facebook-f"></i></a>
        <a href="#" className="text-dark"><i className="fab fa-twitter"></i></a>
        <a href="#" className="text-dark"><i className="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>
);

const TeamSection = () => {
  const members = [
    { name: "John Smith", role: "Master Stylist", image: "https://i.pravatar.cc/300?img=11" },
    { name: "Emily Davis", role: "Color Expert", image: "https://i.pravatar.cc/300?img=22" },
    { name: "Thomas Watson", role: "Senior Barber", image: "https://i.pravatar.cc/300?img=33" }
  ];

  return (
    <section className="team_area py-5 bg-white">
      <div className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <h5 className="text-primary text-uppercase fw-bold mb-3" style={{ letterSpacing: '2px' }}>Our Team</h5>
            <h2 className="display-5 fw-bold serif">Master Artisans</h2>
            <p className="text-muted opacity-75 mt-3">Our team of dedicated professionals is here to transform your vision into reality with expert precision and care.</p>
          </div>
        </div>
        <div className="row">
          {members.map((m, i) => <TeamMember key={i} {...m} />)}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
