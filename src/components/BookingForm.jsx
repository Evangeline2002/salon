import React from 'react';

const BookingForm = () => {
  return (
    <section id="pricing" style={{ background: '#0f0f0f' }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <div>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Book Your Appointment</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Ready for a transformation? Fill out the form and our team will get back to you to confirm your slot.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ color: 'var(--primary)', fontWeight: '700' }}>Mon - Fri:</div>
              <div style={{ color: 'var(--text-muted)' }}>09:00 AM - 08:00 PM</div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ color: 'var(--primary)', fontWeight: '700' }}>Sat - Sun:</div>
              <div style={{ color: 'var(--text-muted)' }}>10:00 AM - 06:00 PM</div>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '3rem' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
              <input type="text" placeholder="John Doe" style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '1rem',
                borderRadius: '10px',
                color: 'white',
                outline: 'none'
              }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Phone Number</label>
              <input type="tel" placeholder="+1 (234) 567-890" style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '1rem',
                borderRadius: '10px',
                color: 'white',
                outline: 'none'
              }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Service</label>
              <select style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '1rem',
                borderRadius: '10px',
                color: 'white',
                outline: 'none'
              }}>
                <option>Hair Styling</option>
                <option>Skincare</option>
                <option>Beard Grooming</option>
              </select>
            </div>
            <button className="btn-primary" type="button" style={{ marginTop: '1rem' }}>Book Now</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
