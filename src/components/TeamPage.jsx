import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';

const TeamPage = () => {
  const artists = [
    { name: "Julian Thorne", role: "Creative Director", img: "https://images.unsplash.com/photo-1503460293376-303bbac10848?q=80&w=400&auto=format&fit=crop" },
    { name: "Sophia Laurent", role: "Senior Colorist", img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=400&auto=format&fit=crop" },
    { name: "Marcus Vane", role: "Master Barber", img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop" },
    { name: "Elena Rossi", role: "Style Artist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop" },
    { name: "David Sterling", role: "Grooming Expert", img: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=400&auto=format&fit=crop" },
    { name: "Oliver Grant", role: "Precision Cutter", img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=400&auto=format&fit=crop" }
  ];

  return (
    <div className="team-page">
      <HipstyleNavbar />
      
      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white serif">Our Master Artists</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> Our Team</p>
        </div>
      </section>

      {/* Artists Part */}
      <section className="artist_part py-5 bg-transparent">
        <div className="container py-5 text-center">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-7">
              <div className="section_tittle mb-5">
                <div className="d-inline-block p-3 rounded-circle bg-primary bg-opacity-10 mb-3">
                  <i className="fas fa-users text-primary fs-2"></i>
                </div>
                <h2 className="fw-bold display-5 mb-4 serif text-white">Meet Our Artist</h2>
                <p className="text-muted opacity-75">Good morning forth gathering doesn't god gathering man and had moveth there dry sixth dominion rule divided behold after had he did not move .</p>
              </div>
            </div>
          </div>
          <div className="row g-4">
            {artists.map((artist, i) => (
              <div key={i} className="col-sm-6 col-lg-4">
                <div className="single_blog_item bg-transparent border border-white border-opacity-10 shadow-lg rounded-4 overflow-hidden p-3 text-white transition-up" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}>
                  <div className="single_blog_img mb-3 overflow-hidden rounded-4">
                    <img src={artist.img} className="img-fluid w-100 transition-scale" alt={artist.name} style={{ height: '300px', objectFit: 'cover', opacity: 0.9 }} />
                  </div>
                  <div className="single_text text-center">
                    <h4 className="fw-bold mb-1 serif">{artist.name}</h4>
                    <p className="text-primary small mb-3 fw-bold text-uppercase">{artist.role}</p>
                    <div className="social_icon d-flex justify-content-center gap-3">
                      <a href="#" className="text-muted hover-primary"><i className="fab fa-facebook-f"></i></a>
                      <a href="#" className="text-muted hover-primary"><i className="fab fa-twitter"></i></a>
                      <a href="#" className="text-muted hover-primary"><i className="fab fa-instagram"></i></a>
                      <a href="#" className="text-muted hover-primary"><i className="fab fa-skype"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                  <img src="https://i.pravatar.cc/80?u=client1" className="rounded-circle shadow-lg border border-primary border-2" alt="Client" />
                </div>
                <h4 className="fw-bold mb-1 serif">Mosan Cameron</h4>
                <p className="text-primary small mb-0 fw-bold text-uppercase tracking-wider">Executive of Fedex</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HipstyleFooter />
      
      <style>{`
        .transition-scale { transition: transform 0.5s ease; }
        .single_blog_item:hover .transition-scale { transform: scale(1.1); }
      `}</style>
    </div>
  );
};

export default TeamPage;
